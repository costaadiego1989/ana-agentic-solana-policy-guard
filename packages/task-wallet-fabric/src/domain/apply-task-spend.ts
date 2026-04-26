import type { Task } from "@colosseum/shared";
import { TaskAlreadyClosedError, TaskSpendExceedsBudgetError } from "./task-wallet-errors.js";

export function applyTaskSpend(task: Task, amount: number): Task {
  if (task.status === "closed") {
    throw new TaskAlreadyClosedError();
  }

  if (amount > task.budgetRemaining) {
    throw new TaskSpendExceedsBudgetError();
  }

  return {
    ...task,
    budgetRemaining: task.budgetRemaining - amount
  };
}
