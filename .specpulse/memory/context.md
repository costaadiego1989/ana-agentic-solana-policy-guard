# Current Context

## Product

Controllable spending layer for AI agents on Solana using x402-compatible payment flows and enterprise-style controls.

## Demo target

In under 90 seconds, show:

1. Admin creates a task with budget.
2. Task vault is created and funded.
3. Approved vendor purchase succeeds.
4. Non-approved vendor purchase fails.
5. Admin clicks `Pause All`.
6. New purchase is blocked.

## Current module framing

- `001-agent-treasury-guard`: policy and governance
- `002-task-wallet-fabric`: per-task financial isolation
- `003-cloaked-vendor-mesh`: controlled vendor access and payment routing

## Working assumptions

- MVP may use mocked or simplified vendor integrations as long as the policy and payment path are believable.
- UI can be centralized in one admin dashboard.
- Some logic can be offchain if the architecture is clear and the demo remains credible.
