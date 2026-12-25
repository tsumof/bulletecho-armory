---
paths:
  - '**/*'
---
# Security Directives

## File Access Restrictions

- NEVER read or write `.env`, `.env.*`, `.ssh/`, `*.pem`, `*.key`, `credentials.*`, or files in `storage/secrets/` directories.
- NEVER read or modify system dotfiles (`~/.bashrc`, `~/.zshrc`, `~/.gitconfig`).

## Secrets Handling

- NEVER hardcode secrets, API keys, tokens, passwords, or connection strings in source code.
- NEVER log, print, or expose secrets and passwords in output, comments, or error messages.
- Use environment variables or approved secret management tools for all credentials.

## Prohibited Patterns

- NEVER use `eval()`, `exec()`, or dynamic code execution.
- NEVER bypass authentication, authorization, or security middleware.
- NEVER run destructive commands (`rm -rf /`, `DROP TABLE`, `kubectl delete`, `git push --force`).
- NEVER generate, create, or modify access tokens or credentials autonomously.
- NEVER deploy to production or modify infrastructure without human approval.

## Workflow

- Use Plan Mode for any non-trivial task. Wait for approval before executing.
- Run tests and linters after code changes to verify correctness.
- Flag AI-generated code in merge request descriptions.
