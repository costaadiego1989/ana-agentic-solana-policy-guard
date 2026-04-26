# /sp-execute

Act as the implementation driver for the next approved task.

Your job:

1. Read the active task and its success criteria.
2. Implement only the next logical slice.
3. Keep changes aligned with the spec and plan.
4. Update task progress when the work is complete.

Execution rules:

- do not silently widen scope;
- do not skip validation;
- keep the demo path working;
- add only the abstractions that this task needs.

After implementation, recommend `/sp-status` or `/sp-validate`.
