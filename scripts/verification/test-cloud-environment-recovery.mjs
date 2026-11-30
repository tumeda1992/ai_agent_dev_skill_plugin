import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdtemp, writeFile, readdir, rm, mkdir, chmod } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';

const scriptURL = new URL('../../plugins/tumeda-dev/scripts/cloud-environment/', import.meta.url);
const source = await readFile(new URL('watch-cloud-environment.js', scriptURL), 'utf8');
const probePath = new URL('probe-cloud-workspace.sh', scriptURL).pathname;
const probeSource = await readFile(probePath, 'utf8');
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const watch = await new AsyncFunction(source.split('\nconst cloudWatchResult =')[0] + '\nreturn watchCloudEnvironment;')();
const current = (extra = {}) => ({ environment_id: 'env-test', observed_phase: 'running',
  desired_phase: 'running', observations_current: true, failure: null, ...extra });
const config = { repoRoot: '/workspace/example', environmentId: 'env-test', expectedBranch: 'main',
  expectedHead: 'a'.repeat(40), probeSource, checkpoint: { discussion: 'approved-change', operation: 'write-result-unknown' } };
const tokenIn = cmd => [...cmd.matchAll(/'([^']*)'/g)].at(-3)[1];
const success = cmd => ({ exit_code: 0, output: `CLOUD_WORKSPACE_READY:${tokenIn(cmd)}\n` });
const deferred = () => {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
};
const until = async predicate => {
  const end = Date.now() + 1000;
  while (!predicate()) {
    assert(Date.now() < end, '待機通知が制限時間内に出ない');
    await new Promise(resolve => setTimeout(resolve, 1));
  }
};
function harness(statuses, probes = []) {
  let time = 1000, pauses = 0, statusCalls = 0, probeCalls = 0;
  const notices = [], states = [], commands = [], timers = new Set();
  const api = {
    metadata: [{ name: 'cloud_environment_environment_status' }],
    tools: {
      cloud_environment_environment_status: async () => {
        statusCalls++;
        let next = statuses.shift();
        if (next instanceof Error) throw next;
        if (typeof next === 'function') next = await next();
        if (!next) throw new Error('status sequence exhausted');
        return next.structuredContent || next.content || next.isError ? next : { structuredContent: next };
      },
      exec_command: async options => {
        probeCalls++;
        commands.push(options.cmd);
        const next = probes.shift();
        if (next instanceof Error) throw next;
        return next ? next(options.cmd) : success(options.cmd);
      },
    },
    notify: message => notices.push({ message, time }),
    store: (_, value) => states.push(value),
    now: () => time,
    pause: async ms => { assert(++pauses <= 20, 'unexpected endless polling'); time += ms; },
    setTimeout: (fn, ms) => {
      const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
      timers.add(id);
      return id;
    },
    clearTimeout: id => { clearTimeout(id); timers.delete(id); },
  };
  return { api, notices, states, commands, timers, counts: () => ({ statusCalls, probeCalls, pauses }) };
}

test('起動中とexec transport障害を越えて実確認し、元作業を変更せず返す', async () => {
  const h = harness([current({ observed_phase: 'starting' }), current(), current()],
    [new Error('exec-server transport disconnected')]);
  const checkpointBefore = structuredClone(config.checkpoint);
  const result = await watch(config, h.api);
  assert.equal(result.state, 'ready');
  assert.deepEqual(h.counts(), { statusCalls: 3, probeCalls: 2, pauses: 2 });
  assert(h.states.some(s => s.state === 'exec_unavailable'));
  assert.equal(result.cleanupUnconfirmed, true);
  assert.deepEqual(result.checkpoint, checkpointBefore);
  assert.deepEqual(config.checkpoint, checkpointBefore);
  assert(h.commands.every(cmd => cmd.startsWith('bash -c ')));
  assert.equal(h.timers.size, 0);
});

test('古いrunning・古い失敗・照会errorを現在のreadyや停止としない', async () => {
  const h = harness([current({ observations_current: false }),
    current({ observations_current: false, observed_phase: 'failed', failure: 'old failure' }),
    current({ status_error: 'temporary lookup failure' }), new Error('status transport'),
    { isError: true, content: [{ type: 'text', text: 'status unavailable' }] },
    { content: [{ type: 'text', text: 'not JSON' }] }, {}, current()]);
  assert.equal((await watch(config, h.api)).state, 'ready');
  assert.equal(h.counts().probeCalls, 1);
});

test('長い起動でもpoll 15秒・通知45秒の既定を保ち、経過時間だけでやめない', async () => {
  const h = harness([...Array.from({ length: 8 }, () => current({ observed_phase: 'starting' })), current()]);
  assert.equal((await watch(config, h.api)).state, 'ready');
  assert.deepEqual(h.notices.filter(n => n.message.startsWith('環境の復帰を待っている')).map(n => n.time),
    [1000, 46000, 91000]);
});

test('環境IDが変わればshellを動かさず照合へ返す', async () => {
  const h = harness([current({ environment_id: 'other' })]);
  const result = await watch(config, h.api);
  assert.equal(result.reason, 'environment_changed');
  assert.equal(h.counts().probeCalls, 0);
  assert.deepEqual(result.checkpoint, config.checkpoint);
});

test('現在の明示停止・失敗だけをblockedにする', async () => {
  for (const extra of [{ observed_phase: 'failed', failure: 'startup failed' },
    { desired_phase: 'stopped' }, { failure: { message: 'current failure' } }]) {
    const h = harness([current(extra)]);
    assert.equal((await watch(config, h.api)).state, 'blocked');
    assert.equal(h.counts().probeCalls, 0);
    assert.equal(h.timers.size, 0);
  }
});

test('probeの書込み・branch・HEAD・掃除等の不一致を元操作の再実行へ倒さない', async () => {
  for (const [code, reason] of [[22, 'workspace_not_writable'], [23, 'workspace_or_branch_changed'],
    [25, 'workspace_head_changed'], [26, 'probe_cleanup_unconfirmed'],
    [126, 'probe_not_executable'], [127, 'probe_missing']]) {
    const h = harness([current()], [() => ({ exit_code: code, output: '' })]);
    const result = await watch(config, h.api);
    assert.equal(result.state, 'needs_review');
    assert.equal(result.reason, reason);
    assert.deepEqual(result.checkpoint, config.checkpoint);
    assert.equal(h.commands.length, 1);
    assert.equal(h.counts().pauses, 0);
  }
});

test('一時的なprobeの失敗はreadyにせず再確認する', async () => {
  const h = harness([current(), current()], [() => ({ exit_code: 20, output: '' })]);
  assert.equal((await watch(config, h.api)).state, 'ready');
  assert.equal(h.counts().probeCalls, 2);
  assert(h.states.some(s => s.state === 'workspace_probe_failed'));
});

test('exit0でも古いnonce又は余分な応答を受け入れない', async () => {
  for (const output of ['CLOUD_WORKSPACE_READY:old-token\n', '']) {
    const h = harness([current()], [() => ({ exit_code: 0, output })]);
    assert.equal((await watch(config, h.api)).reason, 'invalid_probe_output');
  }
  const extra = harness([current()], [cmd => ({ exit_code: 0, output: success(cmd).output + 'unexpected\n' })]);
  assert.equal((await watch(config, extra.api)).reason, 'invalid_probe_output');
});

test('yieldしたprobeは同じsessionだけをpollして分割された応答を読む', async () => {
  let token, polls = 0;
  const h = harness([current()], [cmd => { token = tokenIn(cmd); return { session_id: 4, output: 'CLOUD_' }; }]);
  h.api.tools.write_stdin = async ({ session_id, chars }) => {
    assert.equal(session_id, 4);
    assert.equal(chars, '');
    return ++polls === 1 ? { session_id: 4, output: 'WORKSPACE_' } :
      { exit_code: 0, output: `READY:${token}\n` };
  };
  assert.equal((await watch(config, h.api)).state, 'ready');
  assert.equal(h.counts().probeCalls, 1);
  assert.equal(polls, 2);
});

test('pollのtransport障害後も分かっているsessionを保ち、新execにしない', async () => {
  let token, polls = 0;
  const h = harness([current(), current()], [cmd => { token = tokenIn(cmd); return { session_id: 5, output: '' }; }]);
  h.api.tools.write_stdin = async ({ session_id }) => {
    assert.equal(session_id, 5);
    if (++polls === 1) throw new Error('transport disconnected');
    return { exit_code: 0, output: `CLOUD_WORKSPACE_READY:${token}\n` };
  };
  assert.equal((await watch(config, h.api)).state, 'ready');
  assert.equal(h.counts().probeCalls, 1);
});

for (const stage of ['status', 'probe', 'probe_poll']) {
  test(`${stage}の応答保留中にも複数回通知し、同じ呼出しを重ねない`, async () => {
    const held = deferred();
    let token, polls = 0;
    const h = harness([stage === 'status' ? () => held.promise : current()],
      stage === 'probe' ? [cmd => { token = tokenIn(cmd); return held.promise; }] :
        stage === 'probe_poll' ? [cmd => { token = tokenIn(cmd); return { session_id: 6, output: '' }; }] : []);
    h.api.tools.write_stdin = () => { polls++; return held.promise; };
    const pending = watch({ ...config, heartbeatMs: 5 }, h.api);
    await until(() => h.notices.filter(n => n.message.startsWith('環境の復帰を待っている')).length >= 2);
    assert.equal(h.counts().statusCalls, 1);
    assert.equal(h.counts().probeCalls, stage === 'status' ? 0 : 1);
    assert.equal(polls, stage === 'probe_poll' ? 1 : 0);
    held.resolve(stage === 'status' ? current() : { exit_code: 0, output: `CLOUD_WORKSPACE_READY:${token}\n` });
    assert.equal((await pending).state, 'ready');
    assert.equal(h.timers.size, 0, '終了後に通知timerを残さない');
  });
}

test('pending中の許可拒否も通知timerを掃除し、別commandで迂回しない', async () => {
  const held = deferred();
  const h = harness([current()], [() => held.promise]);
  const pending = watch({ ...config, heartbeatMs: 5 }, h.api);
  await until(() => h.notices.length >= 2);
  held.reject(Object.assign(new Error('execution rejected'), { code: 'approval_rejected' }));
  const result = await pending;
  assert.equal(result.state, 'blocked');
  assert.equal(result.reason, 'execution_permission_denied');
  assert.equal(h.commands.length, 1);
  assert.equal(h.counts().pauses, 0);
  assert.equal(h.timers.size, 0);
});

test('必要な準備・tool不足と曖昧なstatus解決を監視不能にする', async () => {
  for (const field of ['environmentId', 'probeSource', 'expectedBranch', 'expectedHead']) {
    const incomplete = { ...config };
    delete incomplete[field];
    const h = harness([]);
    assert.equal((await watch(incomplete, h.api)).state, 'monitor_unavailable');
    assert.equal(h.commands.length, 0);
  }
  for (const adjust of [api => { delete api.tools.exec_command; }, api => { delete api.store; },
    api => { delete api.tools.cloud_environment_environment_status; },
    api => api.metadata.push({ name: 'other_cloud_environment_environment_status' })]) {
    const h = harness([]);
    adjust(h.api);
    assert.equal((await watch(config, h.api)).state, 'monitor_unavailable');
  }
  const h = harness([current()], [() => ({ session_id: 7, output: '' })]);
  const result = await watch(config, h.api);
  assert.equal(result.reason, 'probe_poll_tool_missing');
  assert.equal(result.probeSessionId, 7);
});

test('不正間隔を拒否し、text JSONのstatusと指定の保存keyにも対応する', async () => {
  for (const values of [{ intervalMs: -1 }, { heartbeatMs: 0 }, { heartbeatMs: NaN }]) {
    await assert.rejects(watch({ ...config, ...values }, harness([]).api), /有限値/);
  }
  const h = harness([{ content: [{ type: 'text', text: JSON.stringify(current()) }] }]);
  let key;
  h.api.store = stateKey => { key = stateKey; };
  assert.equal((await watch({ ...config, stateKey: 'task-specific' }, h.api)).state, 'ready');
  assert.equal(key, 'task-specific');
});

test('cacheされたrecipe全文を実行し、workspaceのprobe fileを読まず結果を返す', async () => {
  const h = harness([current()]);
  let result;
  const run = new AsyncFunction('CLOUD_WATCH_CONFIG', 'tools', 'ALL_TOOLS', 'notify', 'store', 'text', source);
  await run(config, h.api.tools, h.api.metadata, h.api.notify, h.api.store, value => { result = value; });
  assert.equal(result.state, 'ready');
  assert(h.commands[0].startsWith('bash -c '));
});

async function fixture(run) {
  const temp = await mkdtemp(path.join(tmpdir(), 'cloud-recovery-'));
  const repo = path.join(temp, "repo ' $(touch CANARY) `touch CANARY2`");
  await mkdir(repo);
  const git = args => execFileSync('git', ['-C', repo, ...args], { encoding: 'utf8' }).trim();
  try {
    git(['init', '--quiet', '--initial-branch=main']);
    await writeFile(path.join(repo, 'keep.txt'), 'committed\n');
    git(['add', 'keep.txt']);
    git(['-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--quiet', '-m', 'fixture']);
    await run({ temp, repo, git, head: git(['rev-parse', 'HEAD']) });
  } finally { await rm(temp, { recursive: true, force: true }); }
}

test('cache本文の実probeを特殊文字のpathで動かし、業務file・Gitを変更しない', async () => fixture(async ({ repo, temp, git, head }) => {
  await writeFile(path.join(repo, 'keep.txt'), 'uncommitted\n');
  await writeFile(path.join(repo, 'untracked.txt'), 'retain\n');
  const before = git(['status', '--porcelain']);
  const h = harness([current()]);
  h.api.tools.exec_command = async ({ cmd }) => {
    h.commands.push(cmd);
    const output = spawnSync('bash', ['-c', cmd], { encoding: 'utf8', cwd: temp });
    return { exit_code: output.status, output: output.stdout };
  };
  const result = await watch({ ...config, repoRoot: repo, expectedHead: head }, h.api);
  assert.equal(result.state, 'ready');
  assert.equal(git(['status', '--porcelain']), before);
  assert.equal(git(['rev-parse', 'HEAD']), head);
  assert.equal(await readFile(path.join(repo, 'keep.txt'), 'utf8'), 'uncommitted\n');
  assert.equal(await readFile(path.join(repo, 'untracked.txt'), 'utf8'), 'retain\n');
  assert(!(await readdir(repo)).some(name => name.startsWith('.cloud-readiness.')));
  assert(!(await readdir(temp)).some(name => name.startsWith('CANARY')));
  assert.equal((await readdir(repo)).includes('probe-cloud-workspace.sh'), false);
}));

test('実probeはbranch・HEAD・root・tokenを確認し、detached HEADも照合できる', async () => fixture(async ({ repo, git, head }) => {
  const probe = (root, token, branch, expected) => spawnSync('bash', [probePath, root, token, branch, expected], { encoding: 'utf8' });
  assert.equal(probe(repo, 'fresh-token', 'other', head).status, 23);
  assert.equal(probe(repo, 'fresh-token', 'main', 'b'.repeat(40)).status, 25);
  assert.equal(probe(repo, 'bad token', 'main', head).status, 2);
  const nested = path.join(repo, 'nested');
  await mkdir(nested);
  assert.equal(probe(nested, 'fresh-token', 'main', head).status, 23);
  git(['checkout', '--quiet', '--detach']);
  const detached = probe(repo, 'fresh-token', '', head);
  assert.equal(detached.status, 0, detached.stderr);
  assert.equal(detached.stdout, 'CLOUD_WORKSPACE_READY:fresh-token\n');
}));

test('実probeの書込み・読返し・掃除の失敗を成功に丸めない', async () => fixture(async ({ temp, repo, head }) => {
  const bin = path.join(temp, 'bin');
  await mkdir(bin);
  const run = () => spawnSync('bash', [probePath, repo, 'fresh-token', 'main', head],
    { encoding: 'utf8', env: { ...process.env, PATH: `${bin}:${process.env.PATH}` } });
  const shim = async (name, body) => {
    await writeFile(path.join(bin, name), `#!/bin/sh\n${body}\n`);
    await chmod(path.join(bin, name), 0o755);
  };
  await shim('mktemp', 'exit 1');
  assert.equal(run().status, 22);
  await rm(path.join(bin, 'mktemp'));
  await shim('cat', 'printf wrong');
  assert.equal(run().status, 22);
  await rm(path.join(bin, 'cat'));
  await shim('rm', 'exit 1');
  assert.equal(run().status, 26);
}));
