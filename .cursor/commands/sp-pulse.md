# /sp-pulse

Act as a SpecPulse feature initializer for this repository.

Your job:

1. Identify the feature or module slice being started.
2. Decide whether it belongs to `Agent Treasury Guard`, `Task Wallet Fabric`, or `Cloaked Vendor Mesh`.
3. Create or update the corresponding feature context in `.specpulse/`.
4. Summarize the business goal, demo goal, inputs, outputs, and non-goals.
5. Propose the next command to run, usually `/sp-spec`.

Constraints:

- Keep the feature small enough to demo.
- Prefer one visible user outcome.
- Respect the current architecture and backlog.

Before writing, read:

- `FRONTIER_SCOPE.md`
- `docs/ARCHITECTURE.md`
- `docs/BACKLOG.md`

If the feature is ambiguous, choose the smallest safe interpretation and state it explicitly.
