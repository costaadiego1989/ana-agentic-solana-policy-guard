# Plan 001 - Solana Devnet Vault Adapters

## Objective

Replace the fake runtime vault/token adapters with real Solana-backed infrastructure while preserving clean architecture boundaries and the current demo flow.

## Scope

- persist treasury and task-vault signers with Prisma
- implement Solana devnet adapters for vault creation, funding, refund, and lifecycle close
- keep TDD-first coverage for the new infrastructure slice
- remove fake adapter composition from the API runtime

## Architecture Slice

- `application`: existing ports remain stable
- `infrastructure/prisma`: signer wallet repository
- `infrastructure/solana`: devnet client and gateways
- `interface/api`: compose real adapters in `demo-store`

## Files and Modules

- `prisma/schema.prisma`
- `apps/api/src/infrastructure/prisma/**`
- `apps/api/src/infrastructure/solana/**`
- `apps/api/src/demo-store.ts`
- `docs/CLEAN_ARCHITECTURE.md`
- `docs/PERSISTENCE.md`

## Interfaces

- `TaskVaultGateway`
- `SolanaTokenGateway`
- `SigningWalletRepository`
- `SolanaClientPort`

## Risks

- leaking SDK details into application use cases
- storing devnet signers in a way that is unsafe for production assumptions
- network-dependent behavior making the demo brittle
- treating native SOL vault flows as if they were already SPL USDC flows

## Implementation Order

1. Add SDD records and write specs for signer persistence and Solana gateways.
2. Extend Prisma schema for signing wallets.
3. Implement Prisma signer repository.
4. Implement Solana client and devnet gateways.
5. Replace fake adapter composition in `demo-store`.
6. Validate with typecheck, migration, and specs.

## Validation Plan

- Prisma migration applies cleanly
- typecheck passes
- all specs pass
- API composition no longer contains fake vault/token adapters
