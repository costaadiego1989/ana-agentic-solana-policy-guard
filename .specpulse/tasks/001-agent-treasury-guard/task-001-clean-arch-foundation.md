# Task 001 - Clean Architecture Foundation

## Why

The current implementation proves the demo, but mixes orchestration and business rules. We need a stable, testable core before deeper Solana work.

## Files Likely Touched

- `docs/CLEAN_ARCHITECTURE.md`
- `packages/treasury-guard/src/**`
- `packages/treasury-guard/test/**`
- `apps/api/src/demo-store.ts`

## Steps

1. Extract pure treasury guard policy logic into `domain`.
2. Create application use case with explicit ports.
3. Add tests for policy decisions.
4. Route API demo logic through the use case.

## Success Criteria

- treasury guard rules are no longer embedded directly in the API flow
- tests cover allowed and denied paths
- API still returns the same user-visible behavior

## Dependencies

- existing shared domain types
- current demo store

## Owner Module

`Agent Treasury Guard`
