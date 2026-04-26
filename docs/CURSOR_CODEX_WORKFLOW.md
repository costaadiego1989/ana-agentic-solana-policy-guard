# Cursor + Codex Workflow

## What is in this repo

This repository is prepared to use:

- `Cursor Project Rules` in `.cursor/rules/`
- `Cursor custom commands` in `.cursor/commands/`
- `SpecPulse-style SDD` documents in `.specpulse/`
- reusable `agent playbooks` in `agents/`

## How to use in Cursor

According to Cursor docs, project rules live in `.cursor/rules` and custom commands live in `.cursor/commands`. When you type `/` in chat, Cursor shows commands from that directory.

For this repo, the expected local ports are:

- admin web: `http://127.0.0.1:4173`
- API: `http://127.0.0.1:3001`

Recommended flow:

1. Open the repo in Cursor.
2. Start with `/sp-pulse`.
3. Continue with `/sp-spec`.
4. Then `/sp-plan`.
5. Then `/sp-task`.
6. Use `/sp-execute` for the next implementation slice.
7. Use `/use-solana-architect` or a module-specific agent command when you want focused reasoning.

## Available agent commands

- `/use-solana-architect`
- `/use-treasury-guard`
- `/use-task-wallet-fabric`
- `/use-vendor-mesh`
- `/use-admin-ui`
- `/use-qa-verifier`

## How to use in Codex

Codex does not use Cursor commands directly, but the same workflow can be followed by reading:

- `AGENTS.md`
- `agents/*.md`
- `.specpulse/*`

Then asking for work in the same pattern:

1. initialize feature
2. write spec
3. write plan
4. break into tasks
5. implement next slice
6. validate

## Optional SpecPulse CLI

If you want the actual CLI later, the upstream project documents:

```bash
pip install specpulse
specpulse init --here --ai cursor
```

That is optional. This repo already contains the file structure needed to follow the methodology immediately.

## Team recommendation

Use one chat thread per feature or module slice. Keep the active scope narrow:

- treasury guard policy
- task wallet lifecycle
- vendor mesh routing
- admin dashboard polish

This keeps the AI context cleaner and reduces prompt drift.
