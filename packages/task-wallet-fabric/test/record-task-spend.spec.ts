import test from "node:test";
import assert from "node:assert/strict";
import type { Task } from "@colosseum/shared";
import { createRecordTaskSpendUseCase } from "../src/application/use-cases/record-task-spend.js";

const openTask: Task = {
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

test("records spend only against the selected task", async () => {
  let updatedTask: Task | undefined;

  const useCase = createRecordTaskSpendUseCase({
    taskRepository: {
      saveTask: (task) => task,
      findTaskById: () => openTask,
      updateTask: (task) => {
        updatedTask = task;
        return task;
      }
    }
  });

  const result = await useCase({ taskId: openTask.id, amount: 12 });

  assert.equal(result.budgetRemaining, 38);
  assert.equal(updatedTask?.budgetRemaining, 38);
});
