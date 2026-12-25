---
name: global-skill
description: >-
  Cross-cutting security policy rules, commit conventions, and merge request
  description format. Applied across all sessions and all other skills.
---
# Global Instructions

## Security Policy

These rules apply to every task. Violations must be reported immediately.

- NEVER read or write sensitive files: `.env`, `.ssh/`, `*.pem`, `*.key`, `credentials.*`, `secrets/`
- NEVER hardcode secrets, API keys, tokens, or passwords in source code
- NEVER use `eval()`, `exec()`, or dynamic code execution
- NEVER generate, create, or modify access tokens or credentials autonomously
- NEVER deploy to production or modify infrastructure without human approval
- NEVER run destructive commands: `rm -rf /`, `DROP TABLE`, `kubectl delete`, `git push --force`
- NEVER bypass authentication, authorization, or security middleware

## Workflow

- For non-trivial tasks, present a plan to the user and wait for approval before executing.
- Break complex requirements into small, atomic tasks.
- After code changes, run the existing test suite and linting tools.
- When switching between unrelated tasks, clear context to prevent information bleed.

## MCP Usage

- Before first use of any MCP server, read the corresponding skill from `skills/<server-name>/SKILL.md`.
- Tool auto-run is not allowed for any MCP server.

## Commit Convention

Adapt to the current project's style by checking `git log`.

Rules:
- The ticket ID must be UPPERCASE in commits.
- The description must be a single short phrase (not a sentence -- no period at the end).
- NEVER add co-authors to commits. No `Co-authored-by` trailers, no `--author` flags.
- Run the secrets scanner before committing to verify no secrets are staged.

## Merge Request Description

When writing an MR/PR description, use this format:

```
## Summary

{2-3 lines of prose describing what this change does and why.}

## Changes

- {Short phrase describing a specific change}
- {Short phrase describing a specific change}

```

Rules:
- Summary is prose (2-3 sentences), not bullet points.
- Changes uses short phrases (no periods).
- Keep the entire description under 20 lines.
- Only add Verification if there is something non-obvious to test.
