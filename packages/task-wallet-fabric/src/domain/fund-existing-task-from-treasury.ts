import type { Task, Treasury } from "@colosseum/shared";
import { fundTaskFromTreasury } from "./fund-task-from-treasury.js";
import { InvalidTaskFundingAmountError, TaskAlreadyClosedError } from "./task-wallet-errors.js";

export type FundExistingTaskFromTreasuryOutput = {
  fundedTask: Task;
  fundedTreasury: Treasury;
};

export function fundExistingTaskFromTreasury(
  task: Task,
  treasury: Treasury,
  amount: number
): FundExistingTaskFromTreasuryOutput {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new InvalidTaskFundingAmountError();
  }

  if (task.status === "closed") {
    throw new TaskAlreadyClosedError();
  }

  return {
    fundedTask: {
      ...task,
      budgetTotal: task.budgetTotal + amount,
      budgetRemaining: task.budgetRemaining + amount
    },
    fundedTreasury: fundTaskFromTreasury(treasury, amount)
  };
}
