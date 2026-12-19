#!/usr/bin/env node
// Prints the repositories the read jobs need the sync App's read-only token for: every registry
// project whose visibility is not public (docs/sync-setup.md#private-projects). The token is
// minted for exactly these repositories, so it can read nothing else, and is not minted at all
// when the list is empty.
//
// CLI (workflow): node scripts/sync/private-repos.mjs >> "$GITHUB_OUTPUT"   ->   repos=<name>,<name>

import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readJson, repoFromUrl, OWNER, REGISTRY_PATH } from './lib.mjs'

export function privateRepos(registry, owner = OWNER) {
  const names = []
  for (const p of registry.projects) {
    if (p.visibility === 'public') continue
    const { owner: o, name } = repoFromUrl(p.repository)
    if (o === owner && !names.includes(name)) names.push(name)
  }
  return names
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  console.log(`repos=${privateRepos(readJson(REGISTRY_PATH)).join(',')}`)
}
