# Design principles: One Small Engineering

The hub has no user interface. Its "design" is the shape of its files, its CLI output and its generated reports. Agents read this before changing any of them.

## Principles

1. **Readable in a GitHub diff.** Every file is Markdown or JSON a person can review in a PR without tools.
2. **One source of truth per fact.** Status lives only in `projects/registry.json`; reports are generated from it, never edited by hand.
3. **Plain words.** Write for the owner reading on a phone: short sentences, the result first, no jargon without a definition.
4. **Fail loudly, explain the fix.** Validators and the CLI print one line per problem with the file and the next step.

## File formats

- JSON is validated against the schemas in `schemas/` and `ai-standards/schemas/` by the dependency-free checker in `scripts/validate-registry.mjs`. Generated JSON uses the layout Prettier expects (tested in `scripts/ai/ai.test.mjs`).
- Policies in `ai-standards/policies/` have front matter (`id`, `title`), a short `## Core rules` list and `## Details`. Only core rules go into agent instruction files.
- Templates are named `*.tmpl`, never `CLAUDE.md` or `AGENTS.md`, so agents in the hub do not load them as instructions.

## CLI output (`ose ai`)

- One line per repository, then one line per action using `+` create, `~` update, `-` remove, `!` conflict, `=` unchanged.
- A summary line at the end: changed, up to date, conflict, error, skipped.
- Exit codes: 0 success, 1 failure, 2 usage error (prints help). `--json` for machine output, `--dry-run` writes nothing.

## Reports and docs

- Reports in `reports/` and acceptance records in `docs/acceptance/` lead with the outcome, then evidence links.
- Tables for comparisons, numbered lists for steps, links to the file or workflow that is the source.

## Accessibility bar

- Not applicable to an app UI. Markdown uses real headings in order, descriptive link text and tables with header rows, so screen readers on GitHub read it in order.
- The standards this hub distributes set WCAG 2.2 AA as the minimum for every project UI, including screen reader support (`ai-standards/policies/accessibility.md`).

## Non-goals

- No dashboard, website or hosted service for the hub.
- No dependencies to make output prettier.
