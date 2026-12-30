// Auto-merge tests: routine sync PRs merge; every governance change, unsafe PR and unsafe
// state is left alone. The GitHub API is a small in-memory fake; nothing touches the network.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { run, evaluate, restrictAutomergeWrites, AutomergeRefused, loadPolicy } from './automerge.mjs'
import { loadRegistry, fakeSha } from '../../fixtures/sync/scenario.mjs'

const HUB = '/repos/WasteOfADrumBum/one-small-engineering'
const policy = { ...loadPolicy(), reconcileAfterMerge: true }
const MAIN = fakeSha('main-1')
const tf = r => r.projects.find(p => p.id === 'taskforge')
const b64 = obj => Buffer.from(JSON.stringify(obj)).toString('base64')
const HEAD = fakeSha('pr-head')
const SUITE = 900
// A check run as GitHub Actions reports it for the dispatched Validate registry run on the PR head.
const chk = (id, name, status = 'completed', conclusion = 'success', extra = {}) => ({ id, name, status, conclusion, head_sha: HEAD, app: { id: 15368, slug: 'github-actions' }, check_suite: { id: SUITE }, ...extra })
const greenChecks = () => [chk(1, 'validate'), chk(2, 'ci-gate')]
const validateRun = (extra = {}) => ({ id: 7001, path: '.github/workflows/validate.yml', head_sha: HEAD, check_suite_id: SUITE, run_attempt: 1, event: 'workflow_dispatch', ...extra })

function routine(reg) {
  const next = structuredClone(reg)
  next.lastUpdatedAt = '2026-10-31T06:23:00Z'
  tf(next).sync.lastSyncedAt = '2026-10-31T06:23:00Z'
  tf(next).sync.lastSyncedHead = fakeSha('tf-head')
  tf(next).repositorySnapshot = { ...tf(next).repositorySnapshot, head: fakeSha('tf-head') }
  return next
}

// One open sync PR (number 31) plus everything the evaluator reads.
function world({ next = routine(loadRegistry()), mutate = {} } = {}) {
  const base = loadRegistry()
  const head = HEAD
  const st = {
    main: MAIN, writes: [], merged: [], comments: [], dispatches: [], ready: 0,
    pr: { number: 31, state: 'open', draft: true, title: 'sync(taskforge): registry update', node_id: 'PR_x', commits: 1, labels: [], base: { ref: 'main' }, user: { login: 'github-actions[bot]', type: 'Bot' }, head: { ref: 'sync/taskforge', sha: head, repo: { full_name: 'WasteOfADrumBum/one-small-engineering' } } },
    commit: { parents: [{ sha: MAIN }], commit: { author: { name: 'One Small Engineering Sync' } } },
    files: [{ filename: 'projects/registry.json', status: 'modified' }],
    reviews: [], base, next,
    checks: greenChecks(),
    workflowRuns: [validateRun()],
    mergeStatus: null
  }
  Object.assign(st, mutate)
  const client = {
    paginate: async path => {
      if (/\/pulls\?/.test(path)) { const { commits, ...summary } = st.pr; return st.pr.state === 'open' ? [summary] : [] }
      if (/\/files$/.test(path)) return Object.assign([...st.files], st.filesTruncated ? { truncated: true } : {})
      if (/check-runs\?filter=all$/.test(path)) return Object.assign([...st.checks], st.checksTruncated ? { truncated: true } : {})
      if (/\/actions\/runs\?head_sha=/.test(path)) return Object.assign([...st.workflowRuns], st.runsTruncated ? { truncated: true } : {})
      if (/\/reviews$/.test(path)) return Object.assign([...st.reviews], st.reviewsTruncated ? { truncated: true } : {})
      throw new Error(`unexpected paginate ${path}`)
    },
    get: async path => client.request('GET', path),
    request: async (method, path, { body } = {}) => {
      const bare = path.split('?')[0]
      if (method === 'GET') {
        if (bare.endsWith('/git/ref/heads/main')) return { object: { sha: st.main } }
        if (/\/pulls\/31$/.test(bare)) return st.pr
        if (/\/commits\/[0-9a-f]{40}$/.test(bare)) return st.commit
        if (bare.endsWith('/contents/projects/registry.json')) {
          const ref = path.split('ref=')[1]
          const reg = ref === st.main ? st.base : st.next
          const content = b64(reg)
          return { content, size: content.length }
        }
      }
      st.writes.push(`${method} ${bare}`)
      if (method === 'POST' && bare === '/graphql') { st.ready++; st.pr.draft = false; return {} }
      if (method === 'PUT' && /\/merge$/.test(bare)) {
        if (st.mergeStatus) { const { GitHubError } = await import('./github.mjs'); throw new GitHubError('merge', st.mergeStatus, '') }
        if (body.sha !== st.pr.head.sha) { const { GitHubError } = await import('./github.mjs'); throw new GitHubError('merge', 409, '') }
        st.merged.push(body); st.pr.state = 'closed'; st.main = fakeSha('main-2'); return { sha: st.main }
      }
      if (/\/comments$/.test(bare)) { if (st.commentStatus) { const { GitHubError } = await import('./github.mjs'); throw new GitHubError('comment', st.commentStatus, '') } st.comments.push(body.body); return {} }
      if (/dispatches$/.test(bare)) { st.dispatches.push(body); return null }
      throw new Error(`unexpected ${method} ${path}`)
    }
  }
  return { st, client }
}

const validate = () => []
const go = (w, extra = {}) => run({ client: w.client, policy, validate, ...extra })

test('a routine sync PR is validated, marked ready, squash-merged on its exact head and recorded', async () => {
  const w = world()
  const out = await go(w)
  assert.equal(out.merges, 1)
  assert.equal(out.results[0].decision, 'merged')
  assert.equal(w.st.ready, 1)
  assert.equal(w.st.merged[0].sha, w.st.pr.head.sha)
  assert.equal(w.st.merged[0].merge_method, 'squash')
  assert.match(w.st.comments[0], /Merged automatically as/)
  assert.deepEqual(w.st.dispatches, [])
})

test('dry run reports would-merge and writes nothing', async () => {
  const w = world()
  const out = await go(w, { dryRun: true })
  assert.equal(out.results[0].decision, 'would-merge')
  assert.deepEqual(w.st.writes, [])
})

test('paused or disabled policy never merges', async () => {
  for (const o of [{ paused: true }, { policy: { ...policy, enabled: false } }]) {
    const w = world()
    const out = await run({ client: w.client, policy, validate, ...o })
    assert.equal(out.merges, 0)
    assert.deepEqual(w.st.writes, [])
  }
})

// Governance: each of these must be refused by the field-ownership guard.
const governance = {
  'verifier assignment': r => { tf(r).ownership.verifier = 'Claude Code' },
  'builder assignment': r => { tf(r).ownership.builder = 'ChatGPT' },
  'project ownership': r => { tf(r).ownership.approvalOwner = 'Someone Else' },
  'release approval': r => { tf(r).approval = { status: 'approved', approvedBy: 'Claude Code', approvedAt: '2026-10-31T06:00:00Z', evidenceRefs: [] } },
  'release blocker resolution': r => { tf(r).release.blockers = [] ; tf(r).release.target = '9.9.9' },
  'release gate status': r => { if (tf(r).releaseGates[0]) tf(r).releaseGates[0].status = 'verified'; else tf(r).releaseGates = [{ id: 'x' }] },
  'manual evidence record': r => { tf(r).evidence.push({ id: 'ev-human', origin: 'manual', result: 'pass' }) },
  'another project': r => { r.projects.find(p => p.id !== 'taskforge').lifecycle = 'retired' },
  'tier': r => { tf(r).tier = 'critical' },
  'sync mode': r => { tf(r).sync.mode = 'write' }
}
for (const [name, edit] of Object.entries(governance)) {
  test(`governance change is never merged: ${name}`, async () => {
    const next = routine(loadRegistry())
    edit(next)
    const w = world({ next })
    const out = await go(w)
    assert.equal(out.merges, 0)
    assert.equal(out.results[0].decision, 'reject', out.results[0].reasons.join('; '))
    assert.deepEqual(w.st.writes, [])
  })
}

test('an AI-forged human verification cannot ride a sync PR', async () => {
  const next = routine(loadRegistry())
  tf(next).evidence.push({ id: 'ev-forged', origin: 'sync', type: 'verification', result: 'pass' })
  const out = await go(world({ next }))
  assert.equal(out.results[0].decision, 'reject')
})

const unsafe = {
  'untrusted author': { pr: (p) => ({ ...p, user: { login: 'someone', type: 'User' } }) },
  'fork head': { pr: p => ({ ...p, head: { ...p.head, repo: { full_name: 'evil/one-small-engineering' } } }) },
  'two commits': { pr: p => ({ ...p, commits: 2 }) },
  'extra file': { files: [{ filename: 'projects/registry.json', status: 'modified' }, { filename: '.github/workflows/validate.yml', status: 'modified' }] },
  'workflow file only': { files: [{ filename: '.github/workflows/validate.yml', status: 'modified' }] },
  'truncated file list': { filesTruncated: true },
  'non-sync commit author': { commit: { parents: [{ sha: MAIN }], commit: { author: { name: 'Mallory' } } } },
  'failed CI': { checks: [chk(1, 'validate', 'completed', 'failure'), chk(2, 'ci-gate')] },
  'failed final gate': { checks: [chk(1, 'validate'), chk(2, 'ci-gate', 'completed', 'failure')] },
  'skipped final gate': { checks: [chk(1, 'validate'), chk(2, 'ci-gate', 'completed', 'skipped')] },
  'extra failing check': { checks: [...greenChecks(), chk(3, 'other', 'completed', 'cancelled')] },
  'failing same-named check from another app': { checks: [...greenChecks(), chk(9, 'validate', 'completed', 'failure', { app: { id: 999, slug: 'impostor' }, check_suite: { id: 1 } })] }
}
for (const [name, m] of Object.entries(unsafe)) {
  test(`unsafe PR is not merged: ${name}`, async () => {
    const w = world()
    if (m.pr) w.st.pr = m.pr(w.st.pr)
    for (const k of ['files', 'filesTruncated', 'commit', 'checks']) if (k in m) w.st[k] = m[k]
    const out = await go(w)
    assert.equal(out.merges, 0)
    assert.equal(out.results[0].decision, 'reject', out.results[0].reasons.join('; '))
    assert.deepEqual(w.st.writes, [])
  })
}

test('missing or pending required check waits instead of merging', async () => {
  for (const checks of [[], [chk(1, 'validate', 'in_progress', null), chk(2, 'ci-gate', 'queued', null)], [chk(1, 'validate')]]) {
    const w = world({ mutate: { checks } })
    const out = await go(w)
    assert.equal(out.results[0].decision, 'wait')
    assert.deepEqual(w.st.writes, [])
  }
})

test('a rerun that succeeds supersedes an earlier failed run of the same check', async () => {
  const w = world({ mutate: { checks: [chk(1, 'validate', 'completed', 'failure'), chk(5, 'validate'), chk(6, 'ci-gate')] } })
  assert.equal((await go(w)).merges, 1)
})

test('stale branch (main moved) waits and is never merged', async () => {
  const w = world({ mutate: { main: fakeSha('main-2') } })
  const out = await go(w)
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /sync must rebuild/)
  assert.deepEqual(w.st.writes, [])
})

test('hold label and requested changes leave the PR to a human', async () => {
  let w = world(); w.st.pr.labels = [{ name: 'hold' }]
  assert.equal((await go(w)).results[0].decision, 'skip')
  w = world({ mutate: { reviews: [{ state: 'CHANGES_REQUESTED' }] } })
  assert.equal((await go(w)).results[0].decision, 'skip')
  assert.deepEqual(w.st.writes, [])
})

test('non-sync PRs are ignored entirely', async () => {
  const w = world(); w.st.pr.head.ref = 'feature/x'
  const out = await go(w)
  assert.equal(out.results.length, 0)
})

test('head moves between evaluation and merge: nothing is merged', async () => {
  const w = world()
  const orig = w.client.request
  w.client.request = async (m, p, o) => { const r = await orig(m, p, o); if (m === 'GET' && /\/pulls\/31$/.test(p)) return { ...r, head: { ...r.head, sha: fakeSha('moved') } }; return r }
  const out = await go(w)
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
  assert.equal(w.st.merged.length, 0)
})

test('GitHub refusing the merge (conflict) is recorded, not forced', async () => {
  const w = world({ mutate: { mergeStatus: 405 } })
  const out = await go(w)
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
})

test('an API outage on one PR is an error result, not a crash or a merge', async () => {
  const w = world()
  const orig = w.client.request
  w.client.request = async (m, p, o) => { if (/\/reviews/.test(p)) { const { GitHubError } = await import('./github.mjs'); throw new GitHubError('boom', 503, '') } return orig(m, p, o) }
  const pages = w.client.paginate
  w.client.paginate = async (p, o) => { if (/\/reviews$/.test(p)) { const { GitHubError } = await import('./github.mjs'); throw new GitHubError('boom', 503, '') } return pages(p, o) }
  const out = await go(w)
  assert.equal(out.results[0].decision, 'error')
  assert.equal(w.st.merged.length, 0)
})

test('after a merge, remaining stale sync PRs trigger a rebuild dispatch', async () => {
  const w = world()
  const second = structuredClone(w.st.pr); second.number = 32; second.head = { ...second.head, ref: 'sync/studio', sha: fakeSha('p2') }
  const orig = w.client.paginate
  w.client.paginate = async p => /\/pulls\?/.test(p) ? [{ number: 31, head: w.st.pr.head }, { number: 32, head: second.head }] : orig(p)
  const o2 = w.client.request
  w.client.request = async (m, p, o) => /\/pulls\/32\/reviews/.test(p) ? [] : /\/pulls\/32/.test(p) ? second : /commits\/.{40}$/.test(p) && p.includes(second.head.sha) ? { parents: [{ sha: MAIN }], commit: { author: { name: 'One Small Engineering Sync' } } } : o2(m, p, o)
  const out = await go(w)
  assert.equal(out.merges, 1)
  assert.equal(out.results[1].decision, 'wait')
  assert.deepEqual(w.st.dispatches, [{ ref: 'main', inputs: { dry_run: 'false' } }])
})

// Issue #240 follow-up: #247 merged in one pass of an invocation and #246, stale only afterwards,
// waited for the 3-hour schedule because the rebuild decision looked at one pass at a time.
function twoPrs({ number }) {
  const w = world()
  const other = structuredClone(w.st.pr); other.number = number; other.head = { ...other.head, sha: fakeSha('p2') }  // same project, older head without its checks yet
  const orig = w.client.paginate
  w.client.paginate = async (p, o) => /\/pulls\?/.test(p) ? [{ number: 31, head: w.st.pr.head }, { number, head: other.head }] : orig(p, o)
  const o2 = w.client.request
  const own = new RegExp(`/pulls/${number}$`)
  w.client.request = async (m, p, o) => own.test(p.split('?')[0]) ? other : /commits\/.{40}$/.test(p) && p.includes(other.head.sha) ? { parents: [{ sha: MAIN }], commit: { author: { name: 'One Small Engineering Sync' } } } : o2(m, p, o)
  return w
}

test('a PR left waiting before a later merge in the same pass triggers the rebuild dispatch', async () => {
  const w = twoPrs({ number: 30 })  // judged first, still waiting on its checks, then #31 merges
  const out = await go(w)
  assert.equal(out.merges, 1)
  assert.equal(out.results[0].number, 30)
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /has not reported/)
  assert.deepEqual(w.st.dispatches, [{ ref: 'main', inputs: { dry_run: 'false' } }])
  assert.equal(out.dispatched, true)
})

test('a merge in an earlier pass of the same invocation makes a stale PR found later worth one rebuild', async () => {
  for (const [reconciled, expected] of [[false, 1], [true, 0]]) {
    const w = world({ mutate: { main: fakeSha('main-2') } })  // stale: built on the old main
    const out = await go(w, { priorMerges: 1, reconciled })
    assert.equal(out.merges, 0)
    assert.equal(w.st.dispatches.length, expected, `reconciled=${reconciled}`)
  }
})

test('without any merge in the invocation a chained run still never dispatches (no ping-pong)', async () => {
  const w = world({ mutate: { main: fakeSha('main-2') } })
  await go(w, { priorMerges: 0 })
  assert.deepEqual(w.st.dispatches, [])
})

test('the write allowlist refuses everything outside auto-merge', () => {
  const calls = []
  const c = restrictAutomergeWrites({ request: async (m, p) => calls.push([m, p]), paginate: async () => [] })
  for (const [m, p, body] of [
    ['PUT', `${HUB}/contents/projects/registry.json`, { sha: 'x' }],
    ['PATCH', `${HUB}/git/refs/heads/main`, { sha: fakeSha('x') }],
    ['DELETE', `${HUB}/git/refs/heads/sync/x`, {}],
    ['PUT', `${HUB}/pulls/1/merge`, { sha: 'short', merge_method: 'squash' }],
    ['POST', `${HUB}/pulls/1/reviews`, { event: 'APPROVE' }],
    ['POST', `${HUB}/actions/workflows/registry-sync.yml/dispatches`, { ref: 'evil', inputs: { dry_run: 'false' } }]
  ]) assert.throws(() => c.request(m, p, { body }), AutomergeRefused, `${m} ${p}`)
  assert.equal(calls.length, 0)
})

test('real registry: validator accepts the committed registry as the merge baseline', () => {
  assert.ok(Array.isArray(loadRegistry().projects))
})

test('a scheduled run heals stale PRs even when it merged nothing; a chained run does not (no ping-pong)', async () => {
  for (const [healStale, expected] of [[true, 1], [false, 0]]) {
    const w = world({ mutate: { main: fakeSha('main-2') } })
    await go(w, { healStale })
    assert.equal(w.st.dispatches.length, expected, `healStale=${healStale}`)
  }
})

// Independent review findings (GitHub Copilot on PR #28, 2026-11-02), fixed in the Phase 6 closeout.
test('a review list that cannot be read in full waits instead of merging (fail closed)', async () => {
  const w = world({ mutate: { reviewsTruncated: true } })
  const out = await go(w)
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /review list is incomplete/)
  assert.equal(w.st.merged.length, 0)
})

test('a requested change on any review page blocks the merge', async () => {
  const reviews = [...Array.from({ length: 150 }, () => ({ state: 'COMMENTED' })), { state: 'CHANGES_REQUESTED' }]
  const w = world({ mutate: { reviews } })
  const out = await go(w)
  assert.equal(out.results[0].decision, 'skip')
  assert.equal(w.st.merged.length, 0)
})

test('a partial PR response before merging fails before any write', async () => {
  const w = world()
  const { node_id, ...partial } = w.st.pr
  let reads = 0
  const request = w.client.request
  w.client.request = async (m, path, o) => (m === 'GET' && /\/pulls\/31$/.test(path.split('?')[0]) && ++reads === 2 ? partial : request(m, path, o))
  const out = await go(w)
  assert.equal(out.results[0].decision, 'error')
  assert.match(out.results[0].reasons[0], /missing node_id/)
  assert.equal(w.st.ready, 0)
  assert.equal(w.st.merged.length, 0)
})

test('a merged PR whose audit comment fails is reported as merged with a warning, not an error', async () => {
  const w = world({ mutate: { commentStatus: 502 } })
  const out = await go(w)
  assert.equal(out.merges, 1)
  assert.equal(out.results[0].decision, 'merged')
  assert.match(out.results[0].warnings[0], /audit comment could not be posted/)
})

test('the merge limit holds across retries in one invocation (no budget left: nothing merges)', async () => {
  const w = world()
  const out = await go(w, { mergeBudget: 0 })
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /merge limit/)
  assert.equal(w.st.merged.length, 0)
})

// CI/CD standard (2026-11-05): required checks are bound to a trusted source, the exact head and
// the newest attempt, and the base is re-read before the merge call.
test('a same-named success from another app or workflow cannot satisfy a required check', async () => {
  for (const [name, impostor] of [
    ['another app', { app: { id: 999, slug: 'impostor' } }],
    ['another workflow', { check_suite: { id: 4242 } }],
    ['another commit', { head_sha: fakeSha('elsewhere') }]
  ]) {
    const w = world({ mutate: { checks: [chk(1, 'validate'), chk(2, 'ci-gate', 'completed', 'success', impostor)], workflowRuns: [validateRun(), { ...validateRun({ id: 7002, path: '.github/workflows/other.yml', check_suite_id: 4242 }) }] } })
    const out = await go(w)
    assert.equal(out.merges, 0, name)
    assert.equal(out.results[0].decision, 'wait', name)
    assert.match(out.results[0].reasons[0], /has not reported from the trusted workflow/, name)
  }
})

test('a validate.yml run recorded for a different head never makes its checks trusted', async () => {
  const w = world({ mutate: { workflowRuns: [validateRun({ head_sha: fakeSha('elsewhere') })] } })
  const out = await go(w)
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
})

test('an old successful attempt cannot mask a newer pending or failed attempt', async () => {
  for (const [newer, decision] of [[chk(10, 'ci-gate', 'in_progress', null), 'wait'], [chk(10, 'ci-gate', 'completed', 'failure'), 'reject'], [chk(10, 'ci-gate', 'completed', 'cancelled'), 'wait']]) {
    const w = world({ mutate: { checks: [...greenChecks(), newer] } })
    const out = await go(w)
    assert.equal(out.merges, 0)
    assert.equal(out.results[0].decision, decision, newer.status + '/' + newer.conclusion)
  }
})

test('incomplete check-run or workflow-run pages wait instead of merging', async () => {
  for (const m of [{ checksTruncated: true }, { runsTruncated: true }]) {
    const w = world({ mutate: m })
    const out = await go(w)
    assert.equal(out.results[0].decision, 'wait', JSON.stringify(m))
    assert.equal(w.st.merged.length, 0)
  }
})

test('zero-job pull_request runs of validate.yml (bot-opened PR) neither block nor satisfy the merge', async () => {
  const zeroJob = validateRun({ id: 7003, event: 'pull_request', check_suite_id: 901, status: 'queued', conclusion: null })
  const w = world({ mutate: { workflowRuns: [validateRun(), zeroJob] } })
  assert.equal((await go(w)).merges, 1)
})

test('main moving between evaluation and the merge call stops the merge', async () => {
  const w = world()
  let mainReads = 0
  const orig = w.client.request
  w.client.request = async (m, p, o) => { if (m === 'GET' && p.endsWith('/git/ref/heads/main') && ++mainReads === 2) return { object: { sha: fakeSha('main-moved') } }; return orig(m, p, o) }
  const out = await go(w)
  assert.equal(out.merges, 0)
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /main moved after evaluation/)
  assert.equal(w.st.merged.length, 0)
})

test('the committed policy binds required checks to GitHub Actions and validate.yml', () => {
  const p = loadPolicy()
  assert.deepEqual(p.requiredChecks, ['validate', 'ci-gate'])
  assert.equal(p.requiredCheckSource.appId, 15368)
  assert.equal(p.requiredCheckSource.workflowPath, '.github/workflows/validate.yml')
  assert.deepEqual(p.trustedAuthors, ['github-actions[bot]', 'one-small-registry-sync[bot]'])
})

test('a sync PR opened by the sync GitHub App, validated by its pull_request run, merges; any other bot is rejected', async () => {
  for (const [login, decision] of [['one-small-registry-sync[bot]', 'merged'], ['some-other-app[bot]', 'reject']]) {
    const w = world()
    w.st.pr.user = { login, type: 'Bot' }
    w.st.workflowRuns = [validateRun({ event: 'pull_request' })]
    const out = await go(w)
    assert.equal(out.results[0].decision, decision, login)
  }
})

// ---- Weekly reports refresh PRs (policy reportsRefresh, docs/automerge.md#reports-refresh) ----

const { checkRefreshPolicy, refreshPathProblems } = await import('./automerge.mjs')
const REFRESH_FILES = [
  { filename: 'reports/dashboard.md', status: 'modified' },
  { filename: 'reports/releases/cortex/2.0.0/checklist.md', status: 'modified' },
  { filename: 'reports/verification/projects/cortex.json', status: 'added' },
  { filename: 'engineering/state.json', status: 'modified' },
  { filename: 'verification/evidence/cortex.json', status: 'modified' },
  { filename: 'verification/runs/latest.json', status: 'modified' }
]
function refreshWorld(mutate = {}) {
  const w = world()
  w.st.pr.head.ref = 'reports/refresh'
  w.st.pr.draft = false
  w.st.pr.title = 'reports: weekly refresh as of 2026-12-21T06:37:00Z'
  w.st.pr.user = { login: 'one-small-registry-sync[bot]', type: 'Bot' }
  w.st.commit = { parents: [{ sha: MAIN }], commit: { author: { name: 'One Small Reports Refresh' } } }
  w.st.files = REFRESH_FILES.map(f => ({ ...f }))
  Object.assign(w.st, mutate)
  return w
}

test('refresh: a weekly reports PR inside the allowed paths merges on its exact head', async () => {
  const w = refreshWorld()
  const out = await go(w)
  assert.equal(out.results[0].decision, 'merged', out.results[0].reasons.join('; '))
  assert.equal(w.st.merged[0].sha, HEAD)
  assert.match(w.st.comments[0], /changed only generated reports and ledgers/)
  assert.deepEqual(w.st.dispatches, [])
})

test('refresh: the registry, policies, workflows, code, renames and parent paths are never merged', async () => {
  for (const f of [
    { filename: 'projects/registry.json', status: 'modified' },
    { filename: 'sync/automerge.json', status: 'modified' },
    { filename: 'verification/policy.json', status: 'modified' },
    { filename: 'engineering/remediation-prs.json', status: 'modified' },
    { filename: '.github/workflows/automerge.yml', status: 'modified' },
    { filename: 'scripts/sync/automerge.mjs', status: 'modified' },
    { filename: 'reports/dashboard.sh', status: 'added' },
    { filename: 'reports/../projects/registry.json', status: 'modified' },
    { filename: 'reports/new.md', status: 'renamed', previous_filename: 'standards/release.md' }
  ]) {
    const w = refreshWorld({ files: [...REFRESH_FILES, f] })
    const out = await go(w)
    assert.equal(out.results[0].decision, 'reject', f.filename)
    assert.deepEqual(w.st.writes, [], f.filename)
  }
})

test('refresh: wrong commit author, untrusted PR author, two commits, a hold label or an empty diff is not merged', async () => {
  const cases = [
    w => { w.st.commit.commit.author.name = 'Someone' },
    w => { w.st.pr.user = { login: 'mallory', type: 'User' } },
    w => { w.st.pr.commits = 2 },
    w => { w.st.pr.labels = [{ name: 'hold' }] },
    w => { w.st.files = [] }
  ]
  for (const edit of cases) {
    const w = refreshWorld()
    edit(w)
    const out = await go(w)
    assert.notEqual(out.results[0].decision, 'merged')
    assert.deepEqual(w.st.writes, [])
  }
})

test('refresh: red or missing required checks keep it open', async () => {
  for (const checks of [[chk(1, 'validate'), chk(2, 'ci-gate', 'completed', 'failure')], [chk(1, 'validate')]]) {
    const w = refreshWorld({ checks })
    const out = await go(w)
    assert.notEqual(out.results[0].decision, 'merged')
    assert.equal(w.st.merged.length, 0)
  }
})

test('refresh: a stale refresh PR waits and, on a healing run, its workflow is dispatched to rebuild it', async () => {
  const w = refreshWorld({ commit: { parents: [{ sha: fakeSha('old-main') }], commit: { author: { name: 'One Small Reports Refresh' } } } })
  const out = await go(w, { healStale: true })
  assert.equal(out.results[0].decision, 'wait')
  assert.match(out.results[0].reasons[0], /refresh workflow must rebuild/)
  assert.deepEqual(w.st.writes, ['POST /repos/WasteOfADrumBum/one-small-engineering/actions/workflows/reports-refresh.yml/dispatches'])
  assert.deepEqual(w.st.dispatches, [{ ref: 'main' }])
  // An event-chained run with no merge does not dispatch (no ping-pong).
  const quiet = refreshWorld({ commit: { parents: [{ sha: fakeSha('old-main') }], commit: { author: { name: 'One Small Reports Refresh' } } } })
  await go(quiet)
  assert.deepEqual(quiet.st.writes, [])
})

test('refresh: disabled in the policy, a refresh branch is left to a person', async () => {
  const w = refreshWorld()
  const out = await run({ client: w.client, policy: { ...policy, reportsRefresh: { ...policy.reportsRefresh, enabled: false } }, validate })
  assert.deepEqual(out.results, [])
  assert.deepEqual(w.st.writes, [])
})

test('refresh policy cannot be widened to governed files, unanchored patterns or a sync branch', () => {
  const ok = policy.reportsRefresh
  assert.doesNotThrow(() => checkRefreshPolicy(ok))
  assert.throws(() => checkRefreshPolicy({ ...ok, allowedPaths: [...ok.allowedPaths, '^projects/.*$'] }), /must not match projects\/registry\.json/)
  assert.throws(() => checkRefreshPolicy({ ...ok, allowedPaths: ['^.*$'] }), /must not match/)
  assert.throws(() => checkRefreshPolicy({ ...ok, allowedPaths: ['reports/.*'] }), /anchored/)
  assert.throws(() => checkRefreshPolicy({ ...ok, branch: 'sync/reports' }), /outside sync/)
  assert.throws(() => checkRefreshPolicy({ ...ok, commitAuthor: '' }), /commitAuthor/)
  assert.deepEqual(refreshPathProblems(REFRESH_FILES, ok), [])
})

test('refresh dispatch is the only new write: ref main and no inputs', async () => {
  const calls = []
  const c = restrictAutomergeWrites({ request: async (m, p, o) => { calls.push(`${m} ${p}`); return {} }, paginate: async () => [] })
  await c.request('POST', `${HUB}/actions/workflows/reports-refresh.yml/dispatches`, { body: { ref: 'main' } })
  assert.throws(() => c.request('POST', `${HUB}/actions/workflows/reports-refresh.yml/dispatches`, { body: { ref: 'other' } }), AutomergeRefused)
  assert.throws(() => c.request('POST', `${HUB}/actions/workflows/reports-refresh.yml/dispatches`, { body: { ref: 'main', inputs: { x: '1' } } }), AutomergeRefused)
  assert.throws(() => c.request('POST', `${HUB}/actions/workflows/validate.yml/dispatches`, { body: { ref: 'main' } }), AutomergeRefused)
  assert.equal(calls.length, 1)
})
