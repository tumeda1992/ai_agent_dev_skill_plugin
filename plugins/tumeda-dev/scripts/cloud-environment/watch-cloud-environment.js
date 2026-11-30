// 現時点ではCodexのクラウド環境のfunctions.exec向け。Node/shellの常駐daemonではない。
// Claudeでも待機・通知・実確認・照合して再開する方針は共通だが、scriptやadapterは変わり得る。
// 接続中にこのsource・probe本文・CLOUD_WATCH_CONFIGを実行側へcacheする。
async function watchCloudEnvironment(config, api) {
  const checkpoint = config?.checkpoint ?? null;
  const unavailable = reason => ({ state: 'monitor_unavailable', reason, checkpoint });
  if (!config || !api) return unavailable('configuration_missing');
  const intervalMs = config.intervalMs ?? 15000;
  const heartbeatMs = config.heartbeatMs ?? 45000;
  if (!Number.isFinite(intervalMs) || intervalMs < 0 ||
      !Number.isFinite(heartbeatMs) || heartbeatMs <= 0) {
    throw new Error('intervalMsは0以上、heartbeatMsは正の有限値が必要');
  }
  if (typeof config.repoRoot !== 'string' || !config.repoRoot.startsWith('/') ||
      typeof config.environmentId !== 'string' || !config.environmentId ||
      typeof config.expectedBranch !== 'string' ||
      typeof config.expectedHead !== 'string' || !/^[a-f0-9]{40}(?:[a-f0-9]{24})?$/.test(config.expectedHead) ||
      typeof config.probeSource !== 'string' || !config.probeSource.trim()) {
    return unavailable('prepared_configuration_missing');
  }
  const { tools, metadata, notify, store } = api;
  const statusTools = (Array.isArray(metadata) ? metadata : []).filter(t => /cloud_environment_environment_status$/.test(t.name));
  if (statusTools.length !== 1 || typeof tools?.[statusTools[0].name] !== 'function' ||
      typeof tools?.exec_command !== 'function' || typeof notify !== 'function' || typeof store !== 'function') {
    return unavailable('required_tool_missing_or_ambiguous');
  }
  const now = api.now ?? Date.now;
  const pause = api.pause ?? (ms => new Promise(resolve => setTimeout(resolve, ms)));
  const schedule = api.setTimeout ?? setTimeout;
  const cancel = api.clearTimeout ?? clearTimeout;
  const stateKey = config.stateKey ?? 'cloud-environment-watch/state';
  const environmentId = config.environmentId;
  const quote = value => "'" + String(value).replace(/'/g, "'\"'\"'") + "'";
  const permissionDenied = error => {
    const code = error?.code ?? error?.error?.code;
    if (['EACCES', 'EPERM', 'permission_denied', 'approval_rejected', 'sandbox_denied'].includes(code)) return true;
    const message = typeof error === 'string' ? error :
      [error?.message, ...(Array.isArray(error?.content) ? error.content : []).filter(c => c.type === 'text').map(c => c.text)].join(' ');
    return /permission denied|operation not permitted|approval.{0,30}(?:reject|deni)|sandbox.{0,30}(?:deni|block)|auto.?review.{0,30}reject|blocked by/iu.test(message);
  };
  const checkTool = result => {
    if (result?.isError) throw result;
    return result;
  };
  let attempt = 0;
  let state = 'status_pending';
  let stage = 'status';
  let previousState;
  let lastNotice = -Infinity;
  let probeSessionId = null;
  let probeToken;
  let probeOutput = '';
  let cleanupUnconfirmed = false;
  const savedState = () => ({ state, stage, environmentId, attempt, checkpoint,
    checkedAt: now(), ...(probeSessionId != null ? { probeSessionId } : {}),
    ...(cleanupUnconfirmed ? { cleanupUnconfirmed: true } : {}) });
  const waitingNotice = force => {
    store(stateKey, savedState());
    if (force || state !== previousState || now() - lastNotice >= heartbeatMs) {
      notify(`環境の復帰を待っている（${state}、${stage}）。監視を続けている。`);
      lastNotice = now();
    }
    previousState = state;
  };
  // 同じtool呼出しのPromiseを待ち続ける。通知のたびにtoolを起動し直さない。
  const withNotices = async operation => {
    const pending = Promise.resolve().then(operation).then(value => ({ done: true, value }));
    for (;;) {
      let timer;
      try {
        const tick = new Promise(resolve => { timer = schedule(() => resolve({ done: false }), heartbeatMs); });
        const result = await Promise.race([pending, tick]);
        if (result.done) return result.value;
        waitingNotice(true);
      } finally {
        if (timer !== undefined) cancel(timer);
      }
    }
  };
  const finish = (nextState, reason, message) => {
    state = nextState;
    const result = { ...savedState(), ...(reason ? { reason } : {}), repoRoot: config.repoRoot };
    store(stateKey, result);
    notify(message);
    return result;
  };
  notify('クラウド環境の利用可能性の監視を開始する。');
  for (;;) {
    attempt++;
    let status;
    let probing = false;
    stage = 'status';
    try {
      const raw = checkTool(await withNotices(() => tools[statusTools[0].name]({})));
      status = raw?.structuredContent;
      if (!status) status = JSON.parse(raw?.content?.find(c => c.type === 'text')?.text);
      if (!status?.environment_id) throw new Error('missing_environment_id');
      if (status.environment_id !== environmentId) {
        return finish('needs_review', 'environment_changed',
          '環境の識別子が変わった。元作業の実態を照合してから再開する。');
      }
      state = String(status.observed_phase ?? 'unknown').slice(0, 40);
      const current = status.observations_current === true && !status.status_error;
      if (current && (['failed', 'deleted', 'terminated'].includes(state) || status.failure ||
          ['stopped', 'deleted', 'terminated'].includes(status.desired_phase))) {
        return finish('blocked', 'explicit_environment_stop',
          '環境の明示的な停止または障害を検出した。未完作業を保持して停止理由を報告する。');
      }
      if (!current) state = 'status_not_current';
      if (state === 'running') {
        probing = true;
        stage = probeSessionId == null ? 'probe' : 'probe_poll';
        let probe;
        if (probeSessionId == null) {
          probeToken = `${now()}-${attempt}-${Math.random().toString(36).slice(2)}`;
          const cmd = ['bash', '-c', quote(config.probeSource), '--', quote(config.repoRoot),
            quote(probeToken), quote(config.expectedBranch), quote(config.expectedHead)].join(' ');
          probe = checkTool(await withNotices(() => tools.exec_command({
            cmd, yield_time_ms: 1000, max_output_tokens: 500,
          })));
          probeOutput = probe.output ?? '';
        } else {
          probe = { session_id: probeSessionId };
        }
        while (probe.session_id != null && probe.exit_code == null) {
          probeSessionId = probe.session_id;
          if (typeof tools.write_stdin !== 'function') {
            return finish('monitor_unavailable', 'probe_poll_tool_missing',
              'probeは実行中だがpollするtoolがない。復帰済みとせず、sessionと再開点を保持する。');
          }
          stage = 'probe_poll';
          store(stateKey, savedState());
          probe = checkTool(await withNotices(() => tools.write_stdin({
            session_id: probeSessionId, chars: '', yield_time_ms: 1000, max_output_tokens: 500,
          })));
          probeOutput += probe.output ?? '';
        }
        probeSessionId = null;
        const reasons = { 22: 'workspace_not_writable', 23: 'workspace_or_branch_changed',
          25: 'workspace_head_changed', 26: 'probe_cleanup_unconfirmed',
          126: 'probe_not_executable', 127: 'probe_missing' };
        if (reasons[probe.exit_code]) {
          if (probe.exit_code === 26) cleanupUnconfirmed = true;
          return finish('needs_review', reasons[probe.exit_code],
            '接続は戻ったが、作業先・書込み・掃除の確認が通らない。元の処理を再実行せず照合する。');
        }
        if (probe.exit_code === 0 && probeOutput.trim() === `CLOUD_WORKSPACE_READY:${probeToken}`) {
          return finish('ready', null,
            '作業先の実際の読み書きを確認した。元作業側で保存済みの状態を照合して再開する。');
        }
        if (probe.exit_code === 0) {
          return finish('needs_review', 'invalid_probe_output',
            '今回のprobeと応答が一致しない。復帰済みとせず確認処理を調べる。');
        }
        if (probe.exit_code == null) throw new Error('missing_probe_result');
        state = 'workspace_probe_failed';
      }
    } catch (error) {
      if (permissionDenied(error)) {
        return finish('blocked', 'execution_permission_denied',
          '実行許可による拒否を検出した。別commandで迂回せず停止理由を報告する。');
      }
      // 到達不能は原因の特定ではない。結果不明の業務操作はここで再実行しない。
      if (probing) cleanupUnconfirmed = true;
      state = probing ? 'exec_unavailable' : 'status_unavailable';
    }
    waitingNotice(false);
    stage = 'interval';
    await withNotices(() => pause(intervalMs));
  }
}

const cloudWatchResult = await watchCloudEnvironment(CLOUD_WATCH_CONFIG, {
  tools, metadata: ALL_TOOLS, notify, store,
});
text(cloudWatchResult);
