# Spec 001 - Agent Treasury Guard

## Problem Statement

AI agents should not spend from a broad shared treasury without governance. The platform needs a deterministic policy layer that can approve or deny each spend attempt.

## User Value

Admins can let agents operate without losing control over who can be paid, how much can be spent, and when spending must stop.

## Functional Requirements

- maintain a simple spend policy
- enforce per-call amount limit
- enforce vendor allowlist
- support global pause of new purchases
- log every approval and denial decision
- expose policy state in the admin dashboard

## Non-Functional Requirements

- decisions must be deterministic
- denial reasons must be human-readable
- policy checks should be fast enough for demo interactions

## Acceptance Criteria

- approved vendor and valid amount passes policy
- non-approved vendor is denied with explicit reason
- over-limit request is denied with explicit reason
- pause-all blocks all new purchase attempts
- audit trail is visible for each decision

## Demo Proof Points

- judge can see approved purchase
- judge can see denied purchase
- judge can see pause-all take effect immediately

## Non-Goals

- advanced compliance engine
- multi-tenant enterprise permission matrix
- dynamic policy DSL
