# Spec 001 - Cloaked Vendor Mesh

## Problem Statement

Even with task budgets, agents should not buy from arbitrary vendors. A controlled access layer is needed so purchases route only through approved tools and endpoints.

## User Value

Teams can allow agent autonomy while keeping procurement inside approved vendor rails.

## Functional Requirements

- maintain a lean approved vendor registry
- expose approved tools or vendors to the agent
- normalize purchase requests before execution
- route approved purchases through an x402-compatible flow or mock
- block non-approved vendor requests
- log successful and denied attempts

## Non-Functional Requirements

- vendor states must be easy to inspect
- denial behavior must be explicit
- the MVP should allow mocked vendors for speed

## Acceptance Criteria

- approved vendor purchase path succeeds
- non-approved vendor request is denied
- purchase log shows vendor, amount, task, and result
- the route between policy approval and payment execution is understandable

## Demo Proof Points

- one approved MCP tool or vendor succeeds
- one blocked vendor attempt fails on-screen

## Non-Goals

- full marketplace design
- decentralized vendor discovery
- complex routing marketplace economics
