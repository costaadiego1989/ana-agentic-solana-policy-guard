# Task 001 - Task Wallet Fabric Clean Architecture

## Why

Task lifecycle and treasury mutation are still coupled to demo orchestration. We need a reliable application layer before real Solana vault adapters.

## Files Likely Touched

- `packages/task-wallet-fabric/src/**`
- `packages/task-wallet-fabric/test/**`
- `apps/api/src/demo-store.ts`

## Steps

1. Extract pure task lifecycle rules into domain.
2. Create application use cases with explicit repository and gateway ports.
3. Add tests for create/fund, spend, and close/refund.
4. Wire demo state through the new use cases.

## Success Criteria

- task creation no longer depends on ad hoc helper orchestration
- task spend is a use case, not a direct mutation
- close and refund are consistent and test-covered

## Dependencies

- shared domain types
- treasury guard use case already integrated

## Owner Module

`Task Wallet Fabric`
