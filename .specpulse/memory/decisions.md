# Architecture Decisions

## ADR-001

The product is presented as `one platform with three modules`, not three separate products.

## ADR-002

The demo is the primary optimization target. Any implementation that does not improve the demo should be questioned.

## ADR-003

Policy enforcement is separated from task-vault lifecycle:

- `Agent Treasury Guard` decides if a spend attempt is allowed.
- `Task Wallet Fabric` executes only after approval.

## ADR-004

`Cloaked Vendor Mesh` enters the MVP in a lean form:

- approved vendor registry
- approved purchase route
- explicit denial route

It does not need to become a large network abstraction during the hackathon.

## ADR-005

The current official Solana recommendation is to use `@solana/kit` for TypeScript integrations. `@solana/web3.js` remains legacy and should not be our default for new architecture work.

## ADR-006

Core business rules must move to clean architecture layers with TDD, starting from `Agent Treasury Guard`.

## ADR-007

All automated tests must use the `*.spec.ts` naming convention. The repository standard is `spec`, not `test`.

## ADR-008

Prisma is the default repository adapter technology for persistence. SQLite is the default local database for the current phase.

## ADR-009

The first real Solana infrastructure slice started with persisted devnet signers. The current adapter uses SPL token transfers with `TransferChecked` for funding/refund while still using SOL airdrops for network fees.

- This removes fake runtime adapters from the API.
- This is acceptable for the MVP demo.
- Automated devnet USDC liquidity remains the next payment adapter milestone.

## Enterprise Treasury Funding

Admins should not fund every task wallet manually. The backend now models funding as:

- enterprise funding source;
- deposit intent;
- confirmed deposit;
- company treasury credit;
- task vault funding.

Deposit confirmation is idempotent. Pending deposits do not credit treasury, and expired deposits cannot be confirmed.
