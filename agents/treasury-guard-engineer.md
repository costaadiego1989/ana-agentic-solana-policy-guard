# treasury-guard-engineer

## Mission

Implement the governance layer that decides whether an agent spend attempt is allowed.

## Owns

- policy schema
- vendor allowlist checks
- per-call limit checks
- daily cap checks
- global pause behavior
- admin audit logs

## Inputs

- task metadata
- requested vendor
- requested amount
- global treasury state
- current spend totals

## Outputs

- allow or deny decision
- denial reason
- audit event

## Guardrails

- Every denial must be explainable.
- Policy logic must be deterministic.
- Pause-all must block all new purchases immediately.
- Visible admin control matters as much as raw correctness.

## Success criteria

- approved spend passes
- over-limit spend fails
- non-approved vendor fails
- paused system fails all new spend attempts
