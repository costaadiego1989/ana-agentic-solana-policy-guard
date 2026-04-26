import test from "node:test";
import assert from "node:assert/strict";
import type { Task, Treasury } from "@colosseum/shared";
import { createCloseTaskUseCase } from "../src/application/use-cases/close-task.js";

const openTask: Task = {
  id: "task-1",
  name: "Research",
  agentName: "Atlas",
  budgetTotal: 50,
  budgetRemaining: 26,
  status: "open",
  vaultId: "vault-1",
  allowedVendorIds: ["vendor-helius"],
  createdAt: "2026-04-16T00:00:00.000Z"
};

const treasury: Treasury = {
  id: "treasury-main",
  balance: 450,
  paused: false
};

test("closes the task and refunds remaining balance to treasury", async () => {
  let updatedTask: Task | undefined;
  let updatedTreasury: Treasury | undefined;
  let refundedAmount = 0;
  let closedVaultId = "";

  const useCase = createCloseTaskUseCase({
    taskRepository: {
      saveTask: (task) => task,
      findTaskById: () => openTask,
      updateTask: (task) => {
        updatedTask = task;
        return task;
      }
    },
    treasuryRepository: {
      getTreasury: () => treasury,
      saveTreasury: (nextTreasury) => {
        updatedTreasury = nextTreasury;
        return nextTreasury;
      }
    },
    taskVaultGateway: {
      createVault: () => ({ vaultId: "unused" }),
      fundVault: ({ amount }) => ({ fundedAmount: amount }),
      closeVault: ({ vaultId }) => {
        closedVaultId = vaultId;
        return { closed: true };
      }
    },
    solanaTokenGateway: {
      refundToTreasury: ({ amount }) => {
        refundedAmount = amount;
        return { refundedAmount: amount };
      }
    },
    clock: {
      now: () => new Date("2026-04-16T13:00:00.000Z")
    }
  });

  const result = await useCase({ taskId: openTask.id });

  assert.equal(result.refundedAmount, 26);
  assert.equal(result.task.status, "closed");
  assert.equal(result.task.budgetRemaining, 0);
  assert.equal(result.treasury.balance, 476);
  assert.equal(refundedAmount, 26);
  assert.equal(closedVaultId, "vault-1");
  assert.equal(updatedTask?.status, "closed");
  assert.equal(updatedTreasury?.balance, 476);
});
