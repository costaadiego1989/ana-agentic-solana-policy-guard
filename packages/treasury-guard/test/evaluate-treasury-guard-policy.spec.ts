import test from "node:test";
import assert from "node:assert/strict";
import type { Task, Vendor } from "@colosseum/shared";
import { evaluateTreasuryGuardPolicy } from "../src/domain/evaluate-treasury-guard-policy.js";

function makeTask(overrides: Partial<Task> = {}): Task {
  return {
    id: "task-1",
    name: "Research",
    agentName: "Atlas",
    budgetTotal: 50,
    budgetRemaining: 50,
    status: "open",
    vaultId: "vault-1",
    allowedVendorIds: ["vendor-helius"],
    createdAt: "2026-04-16T00:00:00.000Z",
    ...overrides
  };
}

function makeVendor(overrides: Partial<Vendor> = {}): Vendor {
  return {
    id: "vendor-helius",
    name: "Helius MCP",
    status: "approved",
    kind: "mcp-tool",
    endpoint: "https://vendor.helius.example/x402",
    defaultTool: "wallet-intelligence",
    ...overrides
  };
}

test("approves a valid purchase attempt", () => {
  const result = evaluateTreasuryGuardPolicy({
    treasuryPaused: false,
    task: makeTask(),
    vendor: makeVendor(),
    requestedAmount: 12,
    completedSpendToday: 8
  });

  assert.deepEqual(result, { allowed: true, decision: "APPROVED" });
});

test("denies when the treasury is paused", () => {
  const result = evaluateTreasuryGuardPolicy({
    treasuryPaused: true,
    task: makeTask(),
    vendor: makeVendor(),
    requestedAmount: 12,
    completedSpendToday: 0
  });

  assert.equal(result.decision, "SYSTEM_PAUSED");
});

test("denies when the vendor is not allowlisted", () => {
  const result = evaluateTreasuryGuardPolicy({
    treasuryPaused: false,
    task: makeTask({ allowedVendorIds: ["vendor-other"] }),
    vendor: makeVendor(),
    requestedAmount: 12,
    completedSpendToday: 0
  });

  assert.equal(result.decision, "VENDOR_NOT_ALLOWED");
});

test("denies when the request exceeds the per-call limit", () => {
  const result = evaluateTreasuryGuardPolicy({
    treasuryPaused: false,
    task: makeTask(),
    vendor: makeVendor(),
    requestedAmount: 25,
    completedSpendToday: 0
  });

  assert.equal(result.decision, "AMOUNT_EXCEEDS_CALL_LIMIT");
});

test("denies when the request exceeds the daily limit", () => {
  const result = evaluateTreasuryGuardPolicy({
    treasuryPaused: false,
    task: makeTask(),
    vendor: makeVendor(),
    requestedAmount: 12,
    completedSpendToday: 45
  });

  assert.equal(result.decision, "AMOUNT_EXCEEDS_DAILY_LIMIT");
});
