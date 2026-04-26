# Plan 001 - USDC SPL Task Funding

## Objective

Move Task Wallet Fabric from a demo-only funding story into an SPL-compatible vault flow that can support x402 SVM settlement.

## Scope

- keep task budget logic in clean architecture
- add a real `fund existing task` use case
- route websocket `fund_task` through the use case instead of a mock mutation
- use `TransferChecked` for SPL funding/refund through the Solana adapter
- align the default USDC mint with `@x402/svm` devnet defaults

## Architecture Slice

- `domain`: `fundExistingTaskFromTreasury`
- `application`: `createFundExistingTaskUseCase`
- `infrastructure/solana`: SPL token transfer through `transferToken`
- `interface/ws`: `fund_task` event calls `fundTaskFlow`

## Current State

- funding/refund gateway uses SPL token transfers with ATA creation
- token movement uses `getTransferCheckedInstruction`
- default devnet USDC mint now matches `@x402/svm`
- task top-up is no longer an in-store mock

## Remaining Risk

The treasury still needs actual devnet USDC liquidity for full x402 settlement. SOL airdrops only pay network fees; they do not mint or faucet USDC into the treasury token account.

## Validation Plan

- `npm test`
- `npm run check`
- task top-up debits treasury and funds the vault gateway
- closed task cannot be topped up
