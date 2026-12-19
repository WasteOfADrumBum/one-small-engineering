// Tests for the weekly refresh (scripts/ci/refresh.mjs, .github/workflows/reports-refresh.yml).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, symlinkSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { outsideRefreshPaths, restoreLedgers } from './refresh.mjs'
import { ROOT } from '../sync/lib.mjs'

test('refresh paths: generated reports and ledgers only; never the registry, policy, workflows or code', () => {
  assert.deepEqual(outsideRefreshPaths([
    'reports/dashboard.md', 'reports/dashboard.json', 'reports/projects/cortex.md', 'reports/releases/cortex/2.0.0/CHANGELOG.draft.md',
    'reports/engineering/queue.md', 'reports/verification/projects/taskforge.json',
    'engineering/state.json', 'verification/evidence/one-small-ui.json', 'verification/runs/latest.json'
  ]), [])
  const forbidden = [
    'projects/registry.json', 'projects/registry.schema.json', 'sync/automerge.json', 'sync/field-ownership.json',
    'verification/policy.json', 'verification/projects.json', 'engineering/remediation-prs.json', 'standards/definition-of-done.md',
    '.github/workflows/reports-refresh.yml', 'scripts/ci/refresh.mjs', 'package.json', 'README.md',
    'reports/../projects/registry.json', 'reports/dashboard.sh', 'verification/evidence/../policy.json', 'engineering/state.json.bak'
  ]
  assert.deepEqual(outsideRefreshPaths(forbidden), forbidden)
})

function artifact(files) {
  const dir = mkdtempSync(join(tmpdir(), 'orch-'))
  for (const [p, body] of Object.entries(files)) {
    mkdirSync(join(dir, p, '..'), { recursive: true })
    writeFileSync(join(dir, p), body)
  }
  return dir
}

test('restore copies only the ledgers from an orchestrator artifact, never its reports', () => {
  const root = mkdtempSync(join(tmpdir(), 'hub-'))
  for (const d of ['engineering', 'verification/evidence', 'verification/runs', 'reports/engineering']) mkdirSync(join(root, d), { recursive: true })
  writeFileSync(join(root, 'reports/engineering/dashboard.md'), 'committed')
  const dir = artifact({
    'engineering/state.json': '{"s":1}', 'verification/evidence/cortex.json': '{"e":1}', 'verification/runs/latest.json': '{"r":1}',
    'reports/engineering/dashboard.md': 'from artifact'
  })
  const copied = restoreLedgers(dir, root)
  assert.deepEqual(copied.sort(), ['engineering/state.json', 'verification/evidence/cortex.json', 'verification/runs/latest.json'])
  assert.equal(readFileSync(join(root, 'verification/evidence/cortex.json'), 'utf8'), '{"e":1}')
  assert.equal(readFileSync(join(root, 'reports/engineering/dashboard.md'), 'utf8'), 'committed', 'reports are regenerated, not copied')
  // An artifact without ledgers changes nothing.
  assert.deepEqual(restoreLedgers(artifact({ 'reports/x.md': 'y' }), root), [])
})

test('restore refuses an artifact that would write outside the ledgers, or holds a symlink', () => {
  const root = mkdtempSync(join(tmpdir(), 'hub-'))
  const bad = artifact({ 'verification/evidence/notes.txt': 'x' })
  assert.throws(() => restoreLedgers(bad, root), /may not write/)
  assert.equal(existsSync(join(root, 'verification/evidence/notes.txt')), false)
  const link = artifact({ 'engineering/state.json': '{}' })
  mkdirSync(join(link, 'verification/evidence'), { recursive: true })
  symlinkSync(resolve(ROOT, 'projects/registry.json'), join(link, 'verification/evidence/cortex.json'))
  assert.throws(() => restoreLedgers(link, root), /symbolic links/)
})

test('refresh workflow: weekly, build holds no write and no secret, publish only from main through the App', () => {
  const t = readFileSync(resolve(ROOT, '.github/workflows/reports-refresh.yml'), 'utf8').replace(/\r\n/g, '\n')
  assert.match(t, /cron: '\d+ \d+ \* \* [0-6]'/)
  assert.match(t, /^permissions: \{\}$/m)
  assert.doesNotMatch(t, /^\s+(pull_request|pull_request_target|push|workflow_run):/m)
  const jobs = t.split(/\n(?= {2}[a-z]+:$)/m)
  const build = jobs.find(j => /^ {2}build:/m.test(j))
  const publish = jobs.find(j => /^ {2}publish:/m.test(j))
  assert.doesNotMatch(build, /: write|secrets\./)
  assert.match(build, /node scripts\/ci\/refresh\.mjs paths/)
  assert.match(build, /npm run check/)
  assert.match(publish, /if: needs\.build\.outputs\.changed == 'true' && github\.ref == 'refs\/heads\/main' && vars\.SYNC_APP_CLIENT_ID != ''/)
  assert.doesNotMatch(publish, /^ {6}[a-z-]+: write/m, 'the publish job itself holds no write permission; the App token does the writes')
  assert.match(publish, /HEAD:refs\/heads\/reports\/refresh/)
  assert.match(publish, /node scripts\/ci\/refresh\.mjs paths/, 'publish re-checks the paths after applying the patch')
  assert.doesNotMatch(t, /\/merge\b|automerge\.yml\/dispatches/, 'the refresh never merges')
})
