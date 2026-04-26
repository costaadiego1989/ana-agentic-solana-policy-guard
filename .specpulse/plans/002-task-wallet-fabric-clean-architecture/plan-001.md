# Plan 001 - Task Wallet Fabric Clean Architecture

## Objective

Refactor Task Wallet Fabric from helper functions into a clean-architecture module with TDD and explicit vault gateways.

## Scope

- extract task lifecycle domain logic
- add create/fund task use case
- add record spend use case
- add close/refund use case
- define Solana-facing gateway ports without coupling the core to SDK details

## Architecture Slice

- `domain`: task lifecycle rules and refund behavior
- `application`: create funded task, record spend, close task
- `infrastructure`: in-memory repositories and fake vault gateway in the demo store
- `interface`: API flow reusing these use cases

## Solana Direction

The clean-architecture port should support later adapters built on:

- `@solana/kit`
- RPC client + subscriptions
- `TransferChecked` token movement
- task-scoped vault addresses

## Files and Modules

- `packages/task-wallet-fabric/src/domain/*`
- `packages/task-wallet-fabric/src/application/*`
- `packages/task-wallet-fabric/test/*`
- `apps/api/src/demo-store.ts`

## Risks

- duplicating state transitions in both use case and API layer
- letting refund logic remain UI-driven instead of domain-driven
- designing the Solana gateway too early instead of as a simple port

## Implementation Order

1. Extract task lifecycle rules into domain functions.
2. Define repositories and gateway ports.
3. Add create/fund task use case with tests.
4. Add record spend use case with tests.
5. Add close/refund use case with tests.
6. Wire the API demo through the use cases.

## Validation Plan

- task creation and funding behavior passes tests
- spend updates only task-scoped balance
- close returns remaining funds to treasury
- typecheck and existing treasury guard tests stay green
