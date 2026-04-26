# Plan 001 - Clean Architecture Foundation

## Objective

Refactor the MVP foundation so the core business logic is testable, modular, and ready for Solana integration without coupling domain rules to Fastify or UI concerns.

## Scope

- establish clean architecture conventions
- introduce TDD for core module behavior
- refactor `Agent Treasury Guard` first
- define Solana integration direction for future adapters

## Architecture Slice

- `domain`: policy rules
- `application`: evaluate purchase attempt use case
- `infrastructure`: in-memory readers for demo state
- `interface`: Fastify routes calling use cases

## Solana Direction

- use `@solana/kit` as the recommended TypeScript SDK
- use RPC + subscriptions through explicit gateways
- use `TransferChecked` for SPL token transfer flows
- use devnet in development and private RPC in production

## Files and Modules

- `docs/CLEAN_ARCHITECTURE.md`
- `packages/treasury-guard/src/domain/*`
- `packages/treasury-guard/src/application/*`
- `packages/treasury-guard/test/*`
- `apps/api/src/demo-store.ts`

## Risks

- over-refactoring the demo and slowing visible progress
- mixing temporary in-memory state with domain logic
- adding Solana SDK coupling too early to the core

## Implementation Order

1. Write clean architecture guidance.
2. Extract treasury guard domain policy.
3. Add use case with explicit ports.
4. Cover core behavior with tests.
5. Wire the API demo store through the use case.
6. Repeat the pattern in the next module.

## Validation Plan

- all treasury guard tests pass
- typecheck passes
- demo purchase approval and denial still work
