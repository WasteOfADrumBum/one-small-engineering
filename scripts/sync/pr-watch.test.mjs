import { test } from 'node:test'
import assert from 'node:assert/strict'
import { watchedRepos, privateNames, redWorkflows, failingChecks, collect, renderBody, upsertIssue, restrictPrWatchWrites, PrWatchWriteRefused, ISSUE_TITLE } from './pr-watch.mjs'
import { GitHubError } from './github.mjs'

const O = 'https://github.com/WasteOfADrumBum'
const registry = { projects: [{ repository: `${O}/one-small-ui`, visibility: 'public' }, { repository: `${O}/one-small-ui`, visibility: 'public' }] }
const policy = { extraRepositories: [{ repository: `${O}/celebrity-atlas`, visibility: 'private' }, { repository: 'https://github.com/someone-else/x', visibility: 'public' }, { repository: `${O}/reflections-manga`, visibility: 'public', note: 'Actions do not run on this account' }] }

test('watched repositories: projects, the hub and extras, once each, owner only', () => {
  const repos = watchedRepos(registry, policy)
  assert.deepEqual(repos.map(r => r.name), ['one-small-ui', 'one-small-engineering', 'celebrity-atlas', 'reflections-manga'])
  assert.deepEqual(privateNames(repos), ['celebrity-atlas'])
})

test('red workflows: latest finished non-PR run per workflow decides', () => {
  const runs = [
    { workflow_id: 1, name: 'CI', status: 'completed', conclusion: 'failure', event: 'push', created_at: '2026-12-01T00:00:00Z', html_url: 'u1' },
    { workflow_id: 1, name: 'CI', status: 'completed', conclusion: 'success', event: 'push', created_at: '2026-12-02T00:00:00Z', html_url: 'u2' },
    { workflow_id: 2, name: 'Smoke', status: 'completed', conclusion: 'timed_out', event: 'schedule', created_at: '2026-12-02T00:00:00Z', html_url: 'u3' },
    { workflow_id: 3, name: 'PR', status: 'completed', conclusion: 'failure', event: 'pull_request', created_at: '2026-12-03T00:00:00Z', html_url: 'u4' },
    { workflow_id: 4, name: 'Busy', status: 'in_progress', conclusion: null, event: 'push', created_at: '2026-12-03T00:00:00Z', html_url: 'u5' }
  ]
  assert.deepEqual(redWorkflows(runs).map(r => r.name), ['Smoke'])
  assert.deepEqual(failingChecks([{ name: 'a', status: 'completed', conclusion: 'failure' }, { name: 'b', status: 'completed', conclusion: 'skipped' }, { name: 'c', status: 'queued', conclusion: null }]), ['a'])
})

function fakeClient(routes) {
  const get = async path => { for (const [re, v] of routes) if (re.test(path)) { if (v instanceof Error) throw v; return v } throw new GitHubError(`GET ${path}: HTTP 404`, 404, '') }
  return { get, request: (m, p) => get(p), paginate: async p => get(p) }
}

test('collect flags stale and failing PRs and red main; private without token is unreadable', async () => {
  const now = Date.parse('2026-12-30T00:00:00Z')
  const pub = fakeClient([
    [/\/repos\/WasteOfADrumBum\/one-small-ui$/, { default_branch: 'main' }],
    [/one-small-ui\/pulls/, [
      { number: 1, title: 'old', html_url: 'p1', user: { login: 'bot' }, created_at: '2026-12-20T00:00:00Z', head: { sha: 'a' } },
      { number: 2, title: 'new red', html_url: 'p2', user: { login: 'me' }, created_at: '2026-12-29T12:00:00Z', head: { sha: 'b' } },
      { number: 3, title: 'new green', html_url: 'p3', user: { login: 'me' }, created_at: '2026-12-29T12:00:00Z', head: { sha: 'c' } }
    ]],
    [/commits\/b\/check-runs/, { check_runs: [{ name: 'CI gate', status: 'completed', conclusion: 'failure' }] }],
    [/commits\/[ac]\/check-runs/, { check_runs: [] }],
    [/one-small-ui\/actions\/runs/, { workflow_runs: [] }],
    [/one-small-engineering$/, { default_branch: 'main' }],
    [/one-small-engineering\/pulls/, []],
    [/one-small-engineering\/actions\/runs/, { workflow_runs: [] }],
    [/reflections-manga$/, { default_branch: 'main' }],
    [/reflections-manga\/pulls/, []]
  ])
  const { found, unreadable } = await collect(watchedRepos(registry, policy), { publicClient: pub, privateClient: null, now, staleDays: 3 })
  assert.equal(found.length, 1)
  assert.deepEqual(found[0].prs.map(p => p.number), [1, 2])
  assert.deepEqual(unreadable.map(u => u.repo), ['celebrity-atlas'])
  const body = renderBody({ found, unreadable }, { asOf: '2026-12-30T00:00:00Z', staleDays: 3 })
  assert.match(body, /#1 old\]\(p1\) by bot: open 10 days/)
  assert.match(body, /#2 new red\]\(p2\) by me: failing: CI gate/)
  assert.match(body, /celebrity-atlas: private/)
})

test('issue upsert: create, update, close; writes are restricted', async () => {
  const calls = []
  const base = open => ({ get: async () => open, request: async (m, p, o = {}) => { if (m === 'GET') return open; calls.push([m, p, o.body]); return { number: 9 } }, paginate: async () => [] })
  assert.equal((await upsertIssue(restrictPrWatchWrites(base([])), 'b', true)).action, 'created')
  assert.equal((await upsertIssue(restrictPrWatchWrites(base([{ number: 7, title: ISSUE_TITLE }])), 'b', true)).action, 'updated')
  assert.equal((await upsertIssue(restrictPrWatchWrites(base([{ number: 7, title: ISSUE_TITLE }])), 'b', false)).action, 'closed')
  assert.equal((await upsertIssue(restrictPrWatchWrites(base([])), 'b', false)).action, 'none')
  assert.deepEqual(calls.map(c => c[0] + ' ' + c[1]), ['POST /repos/WasteOfADrumBum/one-small-engineering/issues', 'PATCH /repos/WasteOfADrumBum/one-small-engineering/issues/7', 'PATCH /repos/WasteOfADrumBum/one-small-engineering/issues/7'])
  const guarded = restrictPrWatchWrites(base([]))
  assert.throws(() => guarded.request('POST', '/repos/WasteOfADrumBum/one-small-ui/issues', { body: { title: ISSUE_TITLE, body: 'x' } }), PrWatchWriteRefused)
  assert.throws(() => guarded.request('POST', '/repos/WasteOfADrumBum/one-small-engineering/issues', { body: { title: 'other', body: 'x' } }), PrWatchWriteRefused)
  assert.throws(() => guarded.request('PATCH', '/repos/WasteOfADrumBum/one-small-engineering/issues/7', { body: { state: 'open' } }), PrWatchWriteRefused)
  assert.throws(() => guarded.request('PUT', '/repos/WasteOfADrumBum/one-small-ui/pulls/1/merge', { body: {} }), PrWatchWriteRefused)
})
