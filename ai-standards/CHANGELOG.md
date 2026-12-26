# AI engineering standards changelog

Each policy version is applied to managed repositories with `ose ai sync --all`. Versions follow semver: patch for wording that does not change behavior, minor for new or stricter rules, major for changes that remove or reverse a rule.

## 1.1.0 (2026-12-26)

- New policy `project-context`: agents read `docs/PRODUCT.md`, `docs/DESIGN.md` and `docs/SECURITY.md` (threat model) before working in their area, keep every control the threat model lists without adding friction for accepted risks, and follow `.claude/skills/verify/SKILL.md` before reporting work as done.
- New `projectDocs` in the manifest: `ose ai sync` writes a starter for each of those four files when it is missing and never changes it afterwards (project-owned, like `.ai/project.md`). Rollback of an install removes untouched starters only.

## 1.0.0 (2026-11-20)

- First release: ten shared policies (autonomy, security, architecture, code quality, testing, accessibility, documentation, completion, collaboration, learning) with risk-based autonomy levels 1 to 3 as the default.
- Adapters for Claude Code (`CLAUDE.md`), OpenAI Codex (`AGENTS.md`), GitHub Copilot (`.github/copilot-instructions.md`), Gemini CLI (`GEMINI.md`, existing files only) and a portable ChatGPT Projects file.
