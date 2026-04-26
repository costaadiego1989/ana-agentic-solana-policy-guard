import type { Task, Treasury } from "@colosseum/shared";
import { TaskAlreadyClosedError } from "./task-wallet-errors.js";

export function closeTaskAndRefund(
  task: Task,
  treasury: Treasury,
  nowIso: string
): { closedTask: Task; refundedTreasury: Treasury; refundedAmount: number } {
  if (task.status === "closed") {
    throw new TaskAlreadyClosedError();
  }

  return {
    closedTask: {
      ...task,
      status: "closed",
      closedAt: nowIso,
      budgetRemaining: 0
    },
    refundedTreasury: {
      ...treasury,
      balance: treasury.balance + task.budgetRemaining
    },
    refundedAmount: task.budgetRemaining
  };
}
