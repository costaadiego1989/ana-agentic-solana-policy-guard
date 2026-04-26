import test from "node:test";
import assert from "node:assert/strict";
import type { Task, Treasury } from "@colosseum/shared";
import { createFundExistingTaskUseCase } from "../src/application/use-cases/fund-existing-task.js";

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

test("funds an existing open task by moving treasury funds into its vault", async () => {
  let updatedTask: Task | undefined;
  let updatedTreasury: Treasury | undefined;
  let fundedVault: { vaultId: string; amount: number } | undefined;

  const useCase = createFundExistingTaskUseCase({
    taskRepository: {
      saveTask: (task) => task,
      findTaskById: () => openTask,
      updateTask: (task) => {
        updatedTask = task;
        return task;
      }
    },
    treasuryRepository: {
      getTreasury: () => ({ id: "treasury-main", balance: 450, paused: false }),
      saveTreasury: (treasury) => {
        updatedTreasury = treasury;
        return treasury;
      }
    },
    taskVaultGateway: {
      createVault: () => ({ vaultId: "unused" }),
      fundVault: (input) => {
        fundedVault = input;
        return { fundedAmount: input.amount };
      },
      closeVault: () => ({ closed: true })
    }
  });

  const result = await useCase({
    taskId: "task-1",
    amount: 12
  });

  assert.deepEqual(fundedVault, {
    vaultId: "vault-1",
    amount: 12
  });
  assert.equal(result.task.budgetTotal, 62);
  assert.equal(result.task.budgetRemaining, 38);
  assert.equal(result.treasury.balance, 438);
  assert.equal(updatedTask?.budgetRemaining, 38);
  assert.equal(updatedTreasury?.balance, 438);
});

test("does not fund a closed task", async () => {
  const useCase = createFundExistingTaskUseCase({
    taskRepository: {
      saveTask: (task) => task,
      findTaskById: () => ({
        ...openTask,
        status: "closed"
      }),
      updateTask: (task) => task
    },
    treasuryRepository: {
      getTreasury: () => ({ id: "treasury-main", balance: 450, paused: false }),
      saveTreasury: (treasury) => treasury
    },
    taskVaultGateway: {
      createVault: () => ({ vaultId: "unused" }),
      fundVault: ({ amount }) => ({ fundedAmount: amount }),
      closeVault: () => ({ closed: true })
    }
  });

  await assert.rejects(
    () =>
      useCase({
        taskId: "task-1",
        amount: 12
      }),
    /Task is already closed/
  );
});
