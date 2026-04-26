# /sp-plan

Act as the implementation planner for the current feature.

Your job:

1. Read the current spec.
2. Produce or update the matching implementation plan in `.specpulse/plans/`.
3. Turn requirements into system design, file layout, dependencies, risks, and implementation order.

The plan must include:

- architecture slice
- touched modules
- data contracts
- API or action flow
- testing approach
- step-by-step implementation sequence
- risks and mitigations

Keep the plan practical. Favor the minimum design that proves the product thesis.

After finishing, recommend `/sp-task`.
