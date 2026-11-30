// 既存recipeの応答待ち中に通知が出ないことを確認する再現。修正成功の試験ではない。
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const sourcePath = process.argv[2];
if (!sourcePath) throw new Error('監視recipeのsource pathが必要');
const source = await readFile(sourcePath, 'utf8');
const prefix = source.split('\nconst cloudWatchResult =')[0];
const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
const watch = await new AsyncFunction(prefix + '\nreturn watchCloudEnvironment;')();
let resolveStatus;
const waitingStatus = new Promise(resolve => { resolveStatus = resolve; });
const notices = [];
const result = watch({
  repoRoot: '/workspace/example', probePath: '/unused/probe.sh',
  environmentId: 'env-test', expectedBranch: 'main', heartbeatMs: 5,
}, {
  metadata: [{ name: 'cloud_environment_environment_status' }],
  tools: {
    cloud_environment_environment_status: () => waitingStatus,
    exec_command: async ({ cmd }) => ({ exit_code: 0,
      output: `CLOUD_WORKSPACE_READY:${cmd.match(/'(\d+-\d+)'/)[1]}\n` }),
  },
  notify: text => notices.push(text), store: () => {},
});
await new Promise(resolve => setTimeout(resolve, 30));
const duringWait = notices.slice();
resolveStatus({ structuredContent: {
  environment_id: 'env-test', observed_phase: 'running', desired_phase: 'running',
  observations_current: true, failure: null,
} });
const completed = await result;
assert.equal(completed.state, 'ready');
assert.equal(duringWait.length, 1);
assert.equal(duringWait[0], 'クラウド環境の利用可能性の監視を開始する。');
console.log(JSON.stringify({ reproduced: 'pending_status_has_no_heartbeat',
  heartbeat_ms: 5, status_pending_ms_at_least: 30,
  notices_while_pending: duringWait.length, ongoing_wait_notices: 0,
  result_after_status_resolves: completed.state,
}, null, 2));
