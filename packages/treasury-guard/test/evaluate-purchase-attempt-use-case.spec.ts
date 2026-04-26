import test from "node:test";
import assert from "node:assert/strict";
import type { PurchaseAttempt, Task, Treasury, Vendor } from "@colosseum/shared";
import { createEvaluatePurchaseAttemptUseCase } from "../src/application/use-cases/evaluate-purchase-attempt.js";

const treasury: Treasury = {
  id: "treasury-main",
  balance: 500,
  paused: false
};

const task: Task = {
  id: "task-1",
  name: "Research",
  agentName: "Atlas",
  budgetTotal: 50,
  budgetRemaining: 50,
  status: "open",
  vaultId: "vault-1",
  allowedVendorIds: ["vendor-helius"],
  createdAt: "2026-04-16T00:00:00.000Z"
};

const vendor: Vendor = {
  id: "vendor-helius",
  name: "Helius MCP",
  status: "approved",
  kind: "mcp-tool",
  endpoint: "https://vendor.helius.example/x402",
  defaultTool: "wallet-intelligence"
};

test("loads dependencies through ports and approves a valid request", async () => {
  const useCase = createEvaluatePurchaseAttemptUseCase({
    treasuryReader: {
      getTreasury: () => treasury
    },
    taskReader: {
      findTaskById: (taskId) => (taskId === task.id ? task : null)
    },
    vendorReader: {
      findVendorById: (vendorId) => (vendorId === vendor.id ? vendor : null)
    },
    purchaseAttemptReader: {
      findCompletedAttemptsForTaskOnDate: () => []
    },
    clock: {
      now: () => new Date("2026-04-16T12:00:00.000Z")
    }
  });

  const result = await useCase({
    taskId: task.id,
    vendorId: vendor.id,
    amount: 10
  });

  assert.equal(result.allowed, true);
  assert.equal(result.decision, "APPROVED");
  assert.equal(result.task?.id, task.id);
  assert.equal(result.vendor?.id, vendor.id);
});

test("aggregates completed attempts from the selected day", async () => {
  const attempts: PurchaseAttempt[] = [
    {
      id: "buy-1",
      taskId: task.id,
      vendorId: vendor.id,
      tool: "wallet-intelligence",
      amount: 42,
      decision: "APPROVED",
      status: "completed",
      createdAt: "2026-04-16T10:00:00.000Z"
    }
  ];

  const useCase = createEvaluatePurchaseAttemptUseCase({
    treasuryReader: {
      getTreasury: () => treasury
    },
    taskReader: {
      findTaskById: () => task
    },
    vendorReader: {
      findVendorById: () => vendor
    },
    purchaseAttemptReader: {
      findCompletedAttemptsForTaskOnDate: (taskId, isoDate) => {
        assert.equal(taskId, task.id);
        assert.equal(isoDate, "2026-04-16");
        return attempts;
      }
    },
    clock: {
      now: () => new Date("2026-04-16T12:00:00.000Z")
    }
  });

  const result = await useCase({
    taskId: task.id,
    vendorId: vendor.id,
    amount: 12
  });

  assert.equal(result.allowed, false);
  assert.equal(result.decision, "AMOUNT_EXCEEDS_DAILY_LIMIT");
});
