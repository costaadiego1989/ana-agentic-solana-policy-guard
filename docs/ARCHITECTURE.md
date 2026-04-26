# Architecture

## System view

```mermaid
flowchart TD
    A[Admin Dashboard] --> B[Agent Treasury Guard]
    A --> C[Task Wallet Fabric]
    A --> D[Activity Log]
    E[Agent Task] --> F[Cloaked Vendor Mesh]
    F --> B
    B -->|Approve| C
    B -->|Deny| D
    C --> G[Payment Adapter]
    G --> H[Approved Vendor or MCP Tool]
    C --> D
    F --> D
```

## Core thesis

The system is one product with three tightly connected modules:

- `Agent Treasury Guard` decides if a purchase is allowed.
- `Task Wallet Fabric` provides isolated task-scoped funds.
- `Cloaked Vendor Mesh` ensures the agent only buys through approved vendor rails.

## Recommended MVP topology

### Frontend

- single admin dashboard
- task creation form
- approved vendor list
- purchase attempt feed
- pause-all control

### Backend

- API layer for admin and agent operations
- enterprise treasury funding operations
- policy engine module
- task wallet lifecycle module
- vendor routing module
- payment adapter module
- audit event store

### Solana-facing layer

- treasury wallet or vault
- task-scoped wallets or ledger-backed vault records
- x402-compatible payment adapter
- in-process x402 facilitator for MVP

## Suggested repository layout

```text
apps/
  admin-web/
  api/
packages/
  treasury-guard/
  task-wallet-fabric/
  cloaked-vendor-mesh/
  shared/
docs/
.cursor/
.specpulse/
agents/
```

## Primary user flow

1. Admin creates a task with budget and vendor policy.
2. Task Wallet Fabric creates and funds the task vault.
3. Agent requests a purchase through the Cloaked Vendor Mesh.
4. Agent Treasury Guard approves or denies the request.
5. If approved, payment executes from the task vault.
6. Logs appear in the admin dashboard.
7. Admin can pause all future purchases at any time.

## Data model sketch

### Treasury

- `id`
- `balance`
- `paused`

### Treasury Funding Source

- `id`
- `label`
- `type`
- `status`
- `external_address`
- `created_at`

### Treasury Deposit Intent

- `id`
- `treasury_id`
- `funding_source_id`
- `amount`
- `asset`
- `network`
- `destination_address`
- `status`
- `expires_at`
- `transaction_signature`

### Task

- `id`
- `agent_id`
- `budget_total`
- `budget_remaining`
- `status`
- `vendor_policy_id`
- `vault_id`

### Vendor

- `id`
- `name`
- `status`
- `x402_endpoint`
- `pay_to_address`
- `x402_network`

### Purchase Attempt

- `id`
- `task_id`
- `vendor_id`
- `amount`
- `decision`
- `decision_reason`
- `status`
- `x402_endpoint`
- `payment_transaction_signature`
- `payment_network`
- `error_message`
- `created_at`

## Demo-critical behaviors

- approved vendor purchase visibly succeeds
- non-approved vendor visibly fails
- pause-all visibly blocks new requests
- remaining balance can be returned to treasury
- unpaid vendor route emits a real `HTTP 402` challenge

## Current implementation note

The backend now has:

- enterprise treasury funding sources and deposit intents
- policy and task wallet core in clean architecture
- Prisma repositories for treasury, tasks, vendors, activity, purchase attempts, and signing wallets
- devnet task vault adapters using `@solana/kit`
- SPL token transfer with `TransferChecked`
- x402 client execution from the task vault
- local vendor endpoints protected by `HTTP 402`

Current gap:

- deposit confirmation trusts the provided transaction signature
- treasury still needs onchain USDC verification before production use
- full end-to-end x402 settlement depends on the vault holding the same USDC mint required by `@x402/svm`

## Enterprise Treasury Flow

```text
Funding Source -> Deposit Intent -> Confirmed Deposit -> Company Treasury -> Task Vault
```

This keeps Phantom/Squads/custody interaction at the treasury layer. Agents never receive company wallets; they receive scoped task vault budgets.

## Recommended implementation order

1. domain models and fake data
2. treasury guard policy engine
3. task wallet lifecycle
4. approved-vendor route
5. blocked-vendor route
6. pause-all UI and backend
7. logs and final demo polish
