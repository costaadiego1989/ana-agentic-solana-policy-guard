# /sp-task

Act as the task breakdown engine for the current plan.

Your job:

1. Read the implementation plan.
2. Break it into small executable tasks under `.specpulse/tasks/`.
3. Mark dependencies and identify the first task to execute.

Each task should include:

- title
- why it matters
- files likely to change
- success criteria
- dependencies
- module owner

Prefer tasks that can be completed in one focused implementation session.

After finishing, recommend `/sp-execute`.
