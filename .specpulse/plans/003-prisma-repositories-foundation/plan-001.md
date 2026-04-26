# Plan 001 - Prisma Repositories Foundation

## Objective

Introduce Prisma as the default repository infrastructure while preserving clean architecture boundaries and the current TDD-first workflow.

## Scope

- add Prisma schema and client setup
- standardize test naming to `*.spec.ts`
- implement Prisma repository adapters for task, treasury, vendor, and purchase attempts
- keep current in-memory demo flow available while persistence matures

## Architecture Slice

- `domain/application`: unchanged contracts
- `infrastructure/prisma`: concrete repository adapters
- `prisma/schema.prisma`: storage model

## Files and Modules

- `prisma/schema.prisma`
- `apps/api/src/infrastructure/prisma/**`
- `packages/**/test/*.spec.ts`
- `docs/PERSISTENCE.md`

## Risks

- leaking Prisma types into application layers
- over-coupling schema to UI concerns
- breaking test discovery during the rename to `.spec.ts`

## Implementation Order

1. Configure Prisma.
2. Rename existing tests to `.spec.ts`.
3. Add Prisma repository adapters.
4. Generate Prisma Client.
5. Validate with typecheck and specs.

## Validation Plan

- Prisma client generates correctly
- typecheck passes
- all specs pass
