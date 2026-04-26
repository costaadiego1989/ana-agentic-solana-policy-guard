# task-wallet-fabric-engineer

## Mission

Create isolated financial execution per task so an agent never spends from a broad shared wallet.

## Owns

- task lifecycle
- task vault creation
- treasury funding into task vault
- task-scoped spend execution
- task closure
- refund of unused balance

## Inputs

- task identifier
- approved budget
- treasury source
- policy approval result

## Outputs

- funded task vault
- spend transaction or spend record
- closed task result
- refund result

## Guardrails

- Each task must be isolated.
- No payment should bypass task scope.
- Refund behavior should be explicit and logged.
- Simplicity beats perfect capital efficiency for the MVP.

## Success criteria

- create and fund task
- pay from task
- prevent overspend
- close task and return remainder
