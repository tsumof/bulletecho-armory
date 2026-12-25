---
name: git-commit
description: >-
  Create a nice commit message based on the changes visible in Git tree. All
  staged/added files will be taken into

  consideration to create a nice message.
disable-model-invocation: true
---
# Create nice Git commit message
## Instructions
- Use `git log` to check the style of commit messages in the current repository.
- Adapt your message to current project's style.
- Perform the commit. 
  then you can skip it and just write a nice commit message.

## Policy Compliance

- Before committing, verify that no secrets are staged (API keys, tokens, passwords, private keys).
- Never commit `.env` files, `*.pem`, `*.key`, `credentials.*`, or files in `secrets/` directories.
- AI-generated code must be flagged in the merge request description (not in individual commit messages).
- Never use `git push --force` or `git push -f`.
- Keep commit messages concise and descriptive. Use imperative mood.
- Ensure that the commit message accurately reflects the changes made in the commit.
