#!/usr/bin/env node
// Weekly refresh of generated files (.github/workflows/reports-refresh.yml, docs/release-readiness.md#weekly-refresh).
// Only generated reports and the orchestrator's ledgers may change in a refresh; anything else,
// the registry above all, means the refresh went wrong and nothing is published.
//
//   node scripts/ci/refresh.mjs paths     list the changed files (git), exit 1 if any is outside REFRESH_PATHS
//   node scripts/ci/refresh.mjs restore <artifact-dir>
//                                              copy engineering/state.json, verification/evidence/ and
//                                              verification/runs/ from an orchestrator artifact (roadmap E3)

import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, lstatSync, readdirSync } from 'node:fs'
import { join, resolve, relative } from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT } from '../sync/lib.mjs'

// Paths a refresh may add, modify or delete. Anchored; directories end with a slash.
export const REFRESH_PATHS = Object.freeze([
  /^reports\/[A-Za-z0-9._/-]+\.(?:md|json)$/,
  /^engineering\/state\.json$/,
  /^verification\/evidence\/[a-z0-9-]+\.json$/,
  /^verification\/runs\/[A-Za-z0-9._-]+\.json$/
])

// The parts of an orchestrator artifact a refresh takes. Its reports are not copied: they are
// regenerated on the current main, so they always match the registry they are published with.
export const LEDGER_SOURCES = Object.freeze(['engineering/state.json', 'verification/evidence', 'verification/runs'])

export function outsideRefreshPaths(files) {
  return files.filter(f => typeof f !== 'string' || f.includes('..') || !REFRESH_PATHS.some(re => re.test(f)))
}

// Every regular file under dir, relative to dir. Symlinks are refused: an artifact is data.
function filesUnder(dir, base = dir) {
  const out = []
  for (const name of readdirSync(dir).sort()) {
    const full = join(dir, name)
    const st = lstatSync(full)
    if (st.isSymbolicLink()) throw new Error(`${relative(base, full)}: symbolic links are not accepted`)
    if (st.isDirectory()) out.push(...filesUnder(full, base))
    else out.push(relative(base, full).split('\\').join('/'))
  }
  return out
}

export function restoreLedgers(artifactDir, root = ROOT) {
  const copied = []
  for (const src of LEDGER_SOURCES) {
    const from = join(artifactDir, src)
    if (!existsSync(from)) continue
    const files = lstatSync(from).isDirectory() ? filesUnder(from).map(f => `${src}/${f}`) : [src]
    const bad = outsideRefreshPaths(files)
    if (bad.length) throw new Error(`artifact holds files a refresh may not write: ${bad.slice(0, 5).join(', ')}`)
    for (const f of files) cpSync(join(artifactDir, f), join(root, f))
    copied.push(...files)
  }
  return copied
}

export function changedFiles(root = ROOT) {
  const out = execFileSync('git', ['status', '--porcelain=v1', '-z', '--untracked-files=all'], { cwd: root, encoding: 'utf8' })
  const entries = out.split('\0').filter(Boolean)
  const files = []
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i]
    files.push(e.slice(3))
    // A rename or copy is followed by its source path; both must be allowed.
    if (/^[RC]/.test(e)) files.push(entries[++i])
  }
  return files
}

function main(argv) {
  const [cmd, arg] = argv
  if (cmd === 'paths') {
    const files = changedFiles()
    const bad = outsideRefreshPaths(files)
    for (const f of files) console.log(f)
    if (bad.length) { console.error(`refresh: ${bad.length} changed file(s) outside the refresh paths: ${bad.join(', ')}`); return 1 }
    console.error(`refresh: ${files.length} changed file(s), all inside the refresh paths`)
    return 0
  }
  if (cmd === 'restore' && arg) {
    const copied = restoreLedgers(resolve(arg))
    console.log(`refresh: restored ${copied.length} ledger file(s) from the orchestrator artifact`)
    return 0
  }
  console.error('usage: refresh.mjs paths | restore <artifact-dir>')
  return 2
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  try { process.exitCode = main(process.argv.slice(2)) } catch (e) { console.error(`refresh: ${e.message}`); process.exitCode = 1 }
}
