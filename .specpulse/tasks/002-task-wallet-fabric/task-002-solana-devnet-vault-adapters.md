# Task 002 - Solana Devnet Vault Adapters

## Why

The core use cases are already clean. The next step is replacing fake runtime funding/refund behavior with real Solana-backed adapters that keep the demo credible.

## Files Likely Touched

- `prisma/schema.prisma`
- `apps/api/src/infrastructure/prisma/**`
- `apps/api/src/infrastructure/solana/**`
- `apps/api/src/demo-store.ts`
- `docs/CLEAN_ARCHITECTURE.md`
- `docs/PERSISTENCE.md`

## Steps

1. Write specs for signer persistence and vault/refund adapters.
2. Add Prisma persistence for treasury and task-vault signers.
3. Implement a devnet Solana client using the official SDK.
4. Wire real adapters into the API runtime.
5. Remove fake runtime adapter composition.

## Success Criteria

- task vaults are backed by persisted signers
- treasury funding and refund use real Solana transfers
- fake runtime adapters are removed from API composition
- the slice is covered by `*.spec.ts`

## Dependencies

- task wallet fabric ports already defined
- Prisma foundation already in place
- official Solana SDK decision already documented

## Owner Module

`Task Wallet Fabric`
