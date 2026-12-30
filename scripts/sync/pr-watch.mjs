#!/usr/bin/env node
// Stale and red work watch (docs/pr-watch.md). Daily and read-only toward project repositories:
// lists every open pull request older than `staleDays`, every open pull request whose head has a
// failing check, and every workflow whose latest finished run on the default branch failed, across
// the registry projects, this hub and the extra repositories in sync/pr-watch.json. It keeps ONE
// tracking issue in this hub: opened when something is found, its body refreshed each run, and
// closed when everything is clear. It merges, comments on and changes nothing in any project.
//
// CLI (workflow):  node scripts/sync/pr-watch.mjs private >> "$GITHUB_OUTPUT"   ->   repos=<name>,...
//                  node scripts/sync/pr-watch.mjs run      (GITHUB_TOKEN writes the hub issue; READER_TOKEN reads private repos)

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { createClient, expectArray, expectObject, describeAccess, GitHubError } from './github.mjs'
import { ROOT, OWNER, HUB_REPO, REGISTRY_PATH, repoFromUrl, cleanText, safeOutput } from './lib.mjs'

export const ISSUE_TITLE = 'Stale or red work across the One Small repositories'
export const POLICY_PATH = 'sync/pr-watch.json'
const H = `/repos/${OWNER}/${HUB_REPO}`
const RED = new Set(['failure', 'timed_out', 'startup_failure'])
const DAY = 86_400_000

export class PrWatchWriteRefused extends Error {}

// The only writes this module may send: create the tracking issue with its fixed title, and
// update or close that issue. Anything else throws before it reaches GitHub.
const WRITE_RULES = [
  ['POST', new RegExp(`^${H}/issues$`), b => b.title === ISSUE_TITLE && Object.keys(b).every(k => ['title', 'body'].includes(k))],
  ['PATCH', new RegExp(`^${H}/issues/\\d+$`), b => Object.keys(b).every(k => ['body', 'state'].includes(k)) && (b.state === undefined || b.state === 'closed')]
]

export function restrictPrWatchWrites(client) {
  const request = (method, path, options = {}) => {
    if (method !== 'GET') {
      const bare = path.split('?')[0]
      const rule = WRITE_RULES.find(([m, re]) => m === method && re.test(bare))
      if (!rule) throw new PrWatchWriteRefused(`refused ${method} ${bare}: not an allowed pr-watch write`)
      if (!rule[2](options.body || {})) throw new PrWatchWriteRefused(`refused ${method} ${bare}: body is outside what pr-watch may send`)
    }
    return client.request(method, path, options)
  }
  return { request, get: (p, o) => request('GET', p, o), paginate: client.paginate }
}

// Every repository to watch, once each: registry projects, the hub, then the extras.
export function watchedRepos(registry, policy) {
  const out = []
  const add = (url, visibility, note = null) => {
    const { owner, name } = repoFromUrl(url)
    if (owner !== OWNER || out.some(r => r.name === name)) return
    out.push({ owner, name, visibility: visibility === 'public' ? 'public' : 'private', note })
  }
  for (const p of registry.projects) add(p.repository, p.visibility)
  add(`https://github.com/${OWNER}/${HUB_REPO}`, 'public')
  for (const r of policy.extraRepositories || []) add(r.repository, r.visibility, r.note || null)
  return out
}

export function privateNames(repos) {
  return repos.filter(r => r.visibility !== 'public').map(r => r.name)
}

// Latest finished run of each workflow on the default branch, ignoring pull request runs.
export function redWorkflows(runs) {
  const latest = new Map()
  for (const run of runs) {
    if (run.status !== 'completed' || run.event === 'pull_request' || run.event === 'pull_request_target') continue
    const key = run.workflow_id ?? run.name
    const prev = latest.get(key)
    if (!prev || run.created_at > prev.created_at) latest.set(key, run)
  }
  return [...latest.values()].filter(r => RED.has(r.conclusion)).map(r => ({ name: cleanText(r.name, 100), url: r.html_url, at: r.created_at, conclusion: r.conclusion }))
}

export function failingChecks(checkRuns) {
  return checkRuns.filter(c => c.status === 'completed' && RED.has(c.conclusion)).map(c => cleanText(c.name, 100))
}

async function readRepo(client, repo, { now, staleDays }) {
  const base = `/repos/${repo.owner}/${repo.name}`
  const meta = expectObject(await client.get(base), base, ['default_branch'])
  const branch = meta.default_branch
  const pulls = await client.paginate(`${base}/pulls?state=open`, { max: 200 })
  const prs = []
  for (const pr of pulls) {
    const ageDays = Math.floor((now - Date.parse(pr.created_at)) / DAY)
    let failing = []
    try {
      const checks = expectObject(await client.get(`${base}/commits/${pr.head.sha}/check-runs?per_page=100`), 'check runs', ['check_runs'])
      failing = failingChecks(expectArray(checks.check_runs, 'check runs'))
    } catch { failing = [] }
    if (ageDays >= staleDays || failing.length) {
      prs.push({ number: pr.number, title: cleanText(pr.title, 120), url: pr.html_url, author: cleanText(pr.user?.login || 'unknown', 60), ageDays, draft: !!pr.draft, failing })
    }
  }
  let red = []
  let ciUnreadable = false
  if (!repo.note || !/Actions do not run/.test(repo.note)) {
    try {
      const runs = expectObject(await client.get(`${base}/actions/runs?branch=${encodeURIComponent(branch)}&per_page=100`), 'workflow runs', ['workflow_runs'])
      red = redWorkflows(expectArray(runs.workflow_runs, 'workflow runs'))
    } catch (e) {
      // The read-only App token for private repositories has no Actions permission.
      if (!(e instanceof GitHubError) || ![403, 404].includes(e.status)) throw e
      ciUnreadable = true
    }
  }
  return { repo: repo.name, prs, red, ciUnreadable }
}

export async function collect(repos, { publicClient, privateClient, now = Date.now(), staleDays = 3 }) {
  const found = []
  const unreadable = []
  for (const repo of repos) {
    const client = repo.visibility === 'public' ? publicClient : privateClient
    if (!client) { unreadable.push({ repo: repo.name, why: 'private and no read-only token (install the sync App on it)', noToken: true }); continue }
    try {
      const r = await readRepo(client, repo, { now, staleDays })
      if (r.prs.length || r.red.length) found.push(r)
      if (r.ciUnreadable) unreadable.push({ repo: repo.name, why: 'main CI status not readable with the read-only token; pull requests were checked', noToken: true })
    } catch (e) {
      const d = describeAccess(e, repo.name)
      unreadable.push({ repo: repo.name, why: d ? d.message : 'could not be read' })
    }
  }
  return { found, unreadable }
}

export function renderBody({ found, unreadable }, { asOf, staleDays }) {
  const lines = [`Checked ${asOf}. This issue is kept by [PR watch](../blob/main/docs/pr-watch.md): refreshed daily, closed when everything is clear. Nothing here was changed by the watch.`, '']
  if (!found.length) lines.push('Nothing stale or red.')
  for (const f of found) {
    lines.push(`### ${f.repo}`)
    for (const r of f.red) lines.push(`- Red on main: [${md(r.name)}](${r.url}) (${r.conclusion}, ${r.at.slice(0, 10)})`)
    for (const p of f.prs) {
      const why = [p.ageDays >= staleDays ? `open ${p.ageDays} days` : null, p.failing.length ? `failing: ${md(p.failing.slice(0, 4).join(', '))}` : null, p.draft ? 'draft' : null].filter(Boolean).join('; ')
      lines.push(`- [#${p.number} ${md(p.title)}](${p.url}) by ${md(p.author)}: ${why}`)
    }
    lines.push('')
  }
  if (unreadable.length) {
    lines.push('### Not readable', ...unreadable.map(u => `- ${u.repo}: ${u.why}`), '')
  }
  lines.push('Rule: merge green, fix red until mergeable, then merge (standards: stale and red work).')
  return lines.join('\n')
}

const md = s => s.replace(/[[\]`<>]/g, c => ({ '[': '(', ']': ')', '`': "'", '<': '‹', '>': '›' })[c])

export async function upsertIssue(hubClient, body, hasFindings) {
  const issues = expectArray(await hubClient.get(`${H}/issues?state=open&creator=${encodeURIComponent('github-actions[bot]')}&per_page=100`), 'pr-watch issues')
  const issue = issues.find(i => i.title === ISSUE_TITLE && !i.pull_request)
  if (!hasFindings) {
    if (!issue) return { action: 'none' }
    await hubClient.request('PATCH', `${H}/issues/${issue.number}`, { body: { body, state: 'closed' } })
    return { action: 'closed', number: issue.number }
  }
  if (issue) {
    await hubClient.request('PATCH', `${H}/issues/${issue.number}`, { body: { body } })
    return { action: 'updated', number: issue.number }
  }
  const created = await hubClient.request('POST', `${H}/issues`, { body: { title: ISSUE_TITLE, body } })
  return { action: 'created', number: created.number }
}

function load() {
  const registry = JSON.parse(readFileSync(resolve(ROOT, REGISTRY_PATH), 'utf8'))
  const policy = JSON.parse(readFileSync(resolve(ROOT, POLICY_PATH), 'utf8'))
  return { registry, policy }
}

async function main(mode) {
  const { registry, policy } = load()
  const repos = watchedRepos(registry, policy)
  if (mode === 'private') { console.log(`repos=${privateNames(repos).join(',')}`); return 0 }
  if (mode !== 'run') { console.error('usage: pr-watch.mjs private|run'); return 2 }
  const token = process.env.GITHUB_TOKEN || ''
  const reader = process.env.READER_TOKEN || ''
  const now = Date.now()
  const result = await collect(repos, {
    publicClient: createClient({ token }),
    privateClient: reader ? createClient({ token: reader }) : null,
    now,
    staleDays: policy.staleDays
  })
  const asOf = new Date(now).toISOString().replace(/\.\d{3}Z$/, 'Z')
  const body = renderBody(result, { asOf, staleDays: policy.staleDays })
  const outcome = await upsertIssue(restrictPrWatchWrites(createClient({ token })), body, result.found.length > 0 || result.unreadable.some(u => !u.noToken))
  console.log(safeOutput(`pr-watch: ${result.found.length} repo(s) with stale or red work, ${result.unreadable.length} unreadable; issue ${outcome.action}${outcome.number ? ` #${outcome.number}` : ''}`))
  return 0
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main(process.argv[2]).then(code => process.exit(code), e => { console.error(safeOutput(`pr-watch: ${e.message}`)); process.exit(1) })
}
