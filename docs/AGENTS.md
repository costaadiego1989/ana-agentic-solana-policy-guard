# AGENTS

This repository uses a hybrid workflow:

- `SpecPulse-style SDD` for specs, plans, tasks, and execution flow.
- `Cursor custom commands` in `.cursor/commands/` for reusable prompts.
- `Agent playbooks` in `agents/` so the team can invoke focused roles on demand.

## How to work in this repo

Use this order by default:

1. `/sp-pulse` to frame the feature or module slice.
2. `/sp-spec` to write or update the spec.
3. `/sp-plan` to turn the spec into architecture and implementation order.
4. `/sp-task` to break the plan into executable units.
5. `/sp-execute` to implement one task or the next pending task.
6. `/sp-status` and `/sp-validate` to review progress and quality.

Always read these files before making large changes:

- `FRONTIER_SCOPE.md`
- `docs/ARCHITECTURE.md`
- `docs/BACKLOG.md`
- `.specpulse/memory/context.md`

## Project agents

### `solana-architect`

Use for system design, boundaries between modules, treasury flow, x402 integration shape, and Solana account model decisions.

Command:

- `/use-solana-architect`

### `treasury-guard-engineer`

Use for policy enforcement, vendor allowlist, per-call limits, daily limits, pause-all behavior, and admin controls.

Command:

- `/use-treasury-guard`

### `task-wallet-fabric-engineer`

Use for task creation, vault lifecycle, funding, payment execution from task scope, task closing, and treasury refund flow.

Command:

- `/use-task-wallet-fabric`

### `cloaked-vendor-mesh-engineer`

Use for vendor registry, approved tool routing, x402 purchase flow, and denial behavior when a vendor is not approved.

Command:

- `/use-vendor-mesh`

### `fullstack-admin-ui-engineer`

Use for dashboard UX, pause-all control, task creation UI, policy visibility, and demo polish.

Command:

- `/use-admin-ui`

### `qa-verifier`

Use for acceptance criteria, failure scenarios, kill-switch behavior, logs, test plans, and demo verification.

Command:

- `/use-qa-verifier`

## Working agreement

- Treat this as `one product with three modules`, not three disconnected projects.
- Optimize for the hackathon demo first.
- Prefer the smallest slice that proves the thesis.
- Keep docs and specs updated when scope changes.
- Do not add architecture that the demo cannot show.

## Current product thesis

We are building a controllable spending layer for AI agents on Solana:

- `Agent Treasury Guard` controls policy and governance.
- `Task Wallet Fabric` isolates funds per task.
- `Cloaked Vendor Mesh` restricts agents to approved vendors and tools.

The winning demo is:

1. Create task with budget.
2. Fund task vault.
3. Approved vendor purchase succeeds.
4. Unapproved vendor purchase fails.
5. Admin clicks `Pause All`.
6. New purchases stop immediately.
