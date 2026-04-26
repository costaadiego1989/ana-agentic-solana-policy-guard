# Spec 001 - Task Wallet Fabric

## Problem Statement

If agents spend from a shared balance, any mistake or compromise has wide blast radius. Each task should have an isolated financial envelope.

## User Value

Every task gets its own controlled budget, making spend safer and easier to reason about.

## Functional Requirements

- create a task with budget metadata
- create and fund a task-scoped vault or wallet
- execute spend from the task scope only
- track remaining task balance
- close the task when complete
- return unused balance to treasury
- log funding, spend, close, and refund events

## Non-Functional Requirements

- task isolation must be explicit in the data model and UI
- refund behavior must be predictable
- state transitions should be easy to inspect

## Acceptance Criteria

- task can be created with a defined budget
- task vault can be funded from treasury
- spend reduces only the task balance
- task can be closed
- remaining balance is returned to treasury on close

## Demo Proof Points

- admin creates task with 50 USDC equivalent budget
- system shows funded task vault
- purchase is visibly tied to that task
- close action shows refund result

## Non-Goals

- complex yield management
- advanced vault optimization
- cross-chain treasury routing
