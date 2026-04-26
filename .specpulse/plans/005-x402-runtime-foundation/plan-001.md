# Plan 001 - x402 Runtime Foundation

## Objective

Connect the backend purchase flow to a real x402 runtime shape so the project stops being only a policy simulator and starts behaving like a protected vendor payment rail.

## Scope

- persist x402 purchase metadata in Prisma
- create a task-vault x402 payment client
- add a vendor purchase executor for approved routes
- expose a local vendor endpoint protected by HTTP 402
- keep the system honest about the current limitation: treasury USDC liquidity is not automated yet

## Architecture Slice

- `application`: purchase attempt remains orchestrated in `persistent-demo-store`
- `infrastructure/x402`: paid request client, vendor executor, in-process facilitator, vendor HTTP service
- `infrastructure/prisma`: vendor and purchase attempt metadata persistence
- `interface/http`: Fastify vendor route and purchase status mapping

## Decisions

- use `@x402/core`, `@x402/fetch`, and `@x402/svm`
- keep facilitator in-process for the MVP backend instead of adding another HTTP service
- challenge unpaid vendor calls with real `PAYMENT-REQUIRED` headers
- defer USDC task funding to the next slice

## Risks

- exact SVM settlement expects SPL token flows and actual USDC balance in the vault
- fallback facilitator support may advertise supported kinds before a treasury signer exists
- package compatibility between `@x402/svm` and the newer `@solana/kit` version may surface later

## Validation Plan

- `npm test`
- `npm run check`
- unpaid vendor route returns `402` and `PAYMENT-REQUIRED`
- failed x402 execution is persisted as `purchase_failed`
