# Persistence

## Default direction

Prisma is the default repository technology for this project.

For local development and hackathon speed, the first backing store is SQLite.

## Why Prisma

- type-safe repositories
- easy local development with SQLite
- simple migration path to Postgres later
- good fit for clean architecture adapters

## Repository rule

Domain and application layers must depend on repository ports only.

Prisma stays in infrastructure adapters such as:

- `PrismaTaskRepository`
- `PrismaTreasuryRepository`
- `PrismaVendorRepository`
- `PrismaPurchaseAttemptRepository`
- `PrismaSigningWalletRepository`

## Current environment

- local DB: SQLite
- ORM: Prisma
- client generation: `npx prisma generate`
- signer persistence: treasury and task vault keypairs stored for local dev only

## Solana wallet persistence

The current devnet slice persists signing wallets in Prisma so the API can:

- create a dedicated signer-backed vault per task
- keep a persistent treasury signer for funding and refund
- close a task by marking the signer lifecycle as closed after refund

This persistence is explicitly for hackathon and local development speed.

Production direction:

- move signer storage to managed key infrastructure
- keep Prisma as metadata storage, not secret storage

## Migration path

The schema should remain compatible with a future move to Postgres after the hackathon.
