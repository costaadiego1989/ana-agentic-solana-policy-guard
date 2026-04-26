# Plan 001 - Hackathon Foundation

## Objective

Create a clean development foundation for building and demonstrating the three MVP modules with a spec-driven workflow.

## Architecture Slice

- admin dashboard
- policy engine
- task wallet service
- vendor mesh service
- payment adapter layer
- audit log feed

## Recommended repo layout

```text
apps/
  admin-web/
  api/
packages/
  treasury-guard/
  task-wallet-fabric/
  cloaked-vendor-mesh/
  shared/
```

## Implementation Order

1. Define shared domain models.
2. Implement Agent Treasury Guard decisions.
3. Implement task creation and funding flow.
4. Implement approved vendor route and denied vendor path.
5. Build admin UI around the demo path.
6. Add logs, validation, and polish.

## Risks

- trying to make the vendor layer too ambitious
- blurring policy and execution responsibilities
- hiding the task isolation story from the UI

## Validation Plan

- verify each demo step end-to-end
- verify denial paths
- verify pause-all behavior
- verify task close and refund flow
