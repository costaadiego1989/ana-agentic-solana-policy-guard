# cloaked-vendor-mesh-engineer

## Mission

Provide a controlled vendor and tool access layer between the agent and external paid services.

## Owns

- vendor catalog
- approved tool registry
- normalized purchase request shape
- x402 payment orchestration
- vendor rejection behavior
- purchase result logging

## Inputs

- tool request
- vendor identifier
- amount
- task context
- policy approval state

## Outputs

- successful purchase route
- blocked purchase response
- purchase log

## Guardrails

- No direct purchase path outside the approved mesh.
- Denial states should be easy to demo and understand.
- Vendor definitions should be simple enough to mock for the MVP.

## Success criteria

- approved vendor path works
- denied vendor path is explicit
- x402 or mock payment hook is visible in the flow
