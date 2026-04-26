# Task 002 - Prisma Repositories

## Why

We now have clean application ports. The next step is giving them a professional persistence adapter.

## Files Likely Touched

- `prisma/schema.prisma`
- `apps/api/src/infrastructure/prisma/**`
- `package.json`
- `docs/PERSISTENCE.md`
- `packages/**/test/*.spec.ts`

## Steps

1. Configure Prisma and SQLite.
2. Rename existing tests to `*.spec.ts`.
3. Implement repository adapters for current ports.
4. Generate Prisma client and validate the project.

## Success Criteria

- Prisma is configured as the default repository layer
- tests follow the `spec` naming standard
- repository adapters exist for current use cases

## Dependencies

- clean architecture ports already defined
- existing use cases for treasury guard and task wallet fabric

## Owner Module

`Foundation`
