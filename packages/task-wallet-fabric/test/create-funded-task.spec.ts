import test from "node:test";
import assert from "node:assert/strict";
import type { Task, Treasury } from "@colosseum/shared";
import { createCreateFundedTaskUseCase } from "../src/application/use-cases/create-funded-task.js";

test("creates a task, funds the vault, and debits the treasury", async () => {
  let savedTask: Task | undefined;
  let savedTreasury: Treasury | undefined;
  let fundedVaultAmount = 0;

  const useCase = createCreateFundedTaskUseCase({
    taskRepository: {
      saveTask: (task) => {
        savedTask = task;
        return task;
      },
      updateTask: (task) => task,
      findTaskById: () => null
    },
    treasuryRepository: {
      getTreasury: () => ({ id: "treasury", balance: 500, paused: false }),
      saveTreasury: (treasury) => {
        savedTreasury = treasury;
        return treasury;
      }
    },
    taskVaultGateway: {
      createVault: () => ({ vaultId: "vault-123" }),
      fundVault: ({ amount }) => {
        fundedVaultAmount = amount;
        return { fundedAmount: amount };
      },
      closeVault: () => ({ closed: true })
    },
    idGenerator: {
      nextTaskId: () => "task-123",
      nextVaultId: () => "vault-unused"
    },
    clock: {
      now: () => new Date("2026-04-16T12:00:00.000Z")
    }
  });

  const result = await useCase({
    name: "Research Task",
    agentName: "Atlas",
    budget: 50,
    allowedVendorIds: ["vendor-helius"]
  });

  assert.equal(result.task.id, "task-123");
  assert.equal(result.task.vaultId, "vault-123");
  assert.equal(result.treasury.balance, 450);
  assert.equal(fundedVaultAmount, 50);
  assert.equal(savedTask?.budgetRemaining, 50);
  assert.equal(savedTreasury?.balance, 450);
});
