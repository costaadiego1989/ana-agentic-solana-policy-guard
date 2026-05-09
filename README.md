# Colosseum

Colosseum is a governance and treasury control layer for autonomous agents that perform purchase and sell actions on behalf of companies.

## What this project solves

Every agent task gets its own controlled budget. We do not give agents open wallets. We give them scoped financial missions with per-call caps, vendor allowlists, and a global kill switch your treasury team can pull in one click.

"We don't monetize agents. We make agents financially controllable."

Instead of giving agents unrestricted access to company funds, this platform lets businesses create scoped task budgets with clear limits:

- total mission budget
- per-call spending caps
- vendor allowlists
- action rules
- audit trails
- emergency pause switch

The project is designed for companies, treasury teams, procurement teams, AI operations teams, and developers building autonomous agents that need to interact with real financial rails safely.

On Solana, using x402-style payment flows, agents can execute approved transactions while the company keeps control over budget, policy, and risk.

## Why we built this

Autonomous agents are moving from simple chat and workflow automation into real economic activity. Agents are starting to buy services, pay APIs, trigger trades, manage subscriptions, and interact with vendors. But most companies are not ready to give an AI agent direct access to an open wallet or treasury account.

The missing layer is governance.

Companies need a way to let agents act independently while still enforcing financial controls: how much they can spend, who they can pay, what actions are allowed, when they should stop, and how every transaction can be audited.

We are building this now because the infrastructure is finally ready. Solana enables fast, low-cost settlement, and x402 introduces a new model for machine-native payments. As agent-to-agent and agent-to-service transactions grow, businesses will need a policy engine that makes those payments safe, scoped, and accountable.

Our goal is to give companies the confidence to deploy financially controlled agents.

## Repository structure

- `apps/admin-web/agent-guard` — administrative front-end built with Vite and React
- `apps/api` — main backend service
- `packages/` — shared libraries and domain modules
- `agents/` — agent definitions and policy files
- `docs/` — architecture and planning documentation

## Getting started

1. Install dependencies in the root:
   - `npm install`

2. Run the API:
   - `npm run dev:api`

3. Run the admin front-end:
   - `npm run dev:web`

4. Compile and check TypeScript:
   - `npm run build`
   - `npm run check`

## Notes

- The repository uses npm workspaces to manage `apps/` and `packages/`.
- If you need to run front-end scripts directly, go to `apps/admin-web/agent-guard`.
