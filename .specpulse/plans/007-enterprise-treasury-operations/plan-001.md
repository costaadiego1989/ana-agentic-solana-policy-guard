# Plan 001 - Enterprise Treasury Operations

## Objective

Turn funding into an enterprise treasury workflow instead of asking admins to manually fund every task wallet.

## Product Model

Companies fund a governed treasury. Agents receive scoped task vault budgets from that treasury.

## Scope

- register enterprise funding sources
- create treasury deposit intents
- confirm deposits with transaction signatures
- credit treasury only after confirmation
- make confirmation idempotent
- expose funding sources and deposit intents in API state

## Architecture Slice

- `domain`: funding source creation, deposit intent creation, deposit confirmation
- `application`: use cases for treasury operations
- `infrastructure/prisma`: repositories and migration
- `interface/http`: treasury funding endpoints
- `interface/dashboard`: can render Treasury Operations from `/api/state`

## Dashboard Flow

1. Admin connects a funding source, such as Squads, Phantom, or custody/MPC.
2. Admin creates a deposit intent for a USDC amount.
3. Dashboard shows the destination treasury address, amount, network, and expiry.
4. Admin sends funds from the enterprise wallet.
5. Backend confirms the deposit by transaction signature.
6. Company treasury balance increases once.
7. Tasks are funded from company treasury into scoped vaults.

## Validation Plan

- pending deposit does not credit treasury
- confirmation credits treasury exactly once
- expired deposit cannot be confirmed
- `npm test`
- `npm run check`

## Current Limit

The confirmation endpoint currently trusts the provided transaction signature. The next production-grade step is an onchain verifier that checks USDC mint, destination treasury token account, amount, and signature finality before crediting treasury.
