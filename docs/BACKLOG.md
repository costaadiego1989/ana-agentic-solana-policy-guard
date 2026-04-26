# Technical Backlog

## Module 1 - Agent Treasury Guard

### Goal

Create the governance layer that decides whether the agent is allowed to spend.

### MVP scope

- simple policy model
- per-call limit
- vendor allowlist
- global pause
- admin dashboard visibility

### Build slices

1. Define `Policy`, `VendorPolicy`, and `TreasuryState` models.
2. Implement `evaluatePurchaseAttempt`.
3. Return explicit denial reasons:
   - `SYSTEM_PAUSED`
   - `VENDOR_NOT_ALLOWED`
   - `AMOUNT_EXCEEDS_CALL_LIMIT`
   - `AMOUNT_EXCEEDS_DAILY_LIMIT`
4. Log every decision.
5. Surface policy state in the UI.

### Demo acceptance

- allowed purchase passes
- blocked vendor fails
- over-limit request fails
- pause-all blocks all new attempts

## Module 2 - Task Wallet Fabric

### Goal

Give every agent task an isolated budget and execution surface.

### MVP scope

- create task
- create/fund task vault
- pay from task
- close task
- refund remainder to treasury

### Build slices

1. Define `Task` and `TaskVault` models.
2. Create task creation endpoint or action.
3. Implement funding from treasury.
4. Implement task-scoped payment execution.
5. Update remaining balance after spend.
6. Implement task close and treasury refund.
7. Add task activity logs.

### Demo acceptance

- task with 50 budget can be created
- approved purchase reduces task balance
- close action returns leftover funds

## Module 3 - Cloaked Vendor Mesh

### Goal

Create the narrow procurement rail that only permits approved vendors and tools.

### MVP scope

- approved vendor registry
- approved tool routing
- x402-compatible or mocked payment path
- rejection of non-approved vendors

### Build slices

1. Define `Vendor` registry shape.
2. Add one approved vendor and one blocked vendor for demo.
3. Normalize purchase request payload.
4. Route approved request through payment adapter.
5. Return explicit blocked response for non-approved vendor.
6. Log both outcomes.

### Demo acceptance

- one approved vendor succeeds
- one blocked vendor fails
- logs show task, vendor, amount, and result

## Cross-cutting work

### Admin Dashboard

- create task form
- vendor list
- recent purchase attempts
- pause-all button
- treasury and task balance visibility

### Logging and audit

- funding events
- purchase attempts
- denials
- pause events
- task closure and refunds

### Demo polish

- seeded demo data
- clean success and failure toasts or statuses
- deterministic walkthrough script

## Recommended delivery sequence

1. Treasury Guard core decision logic
2. Task creation and funding
3. Approved purchase path
4. Denied purchase path
5. Pause-all path
6. Close task and refund
7. UI polish and walkthrough rehearsal
