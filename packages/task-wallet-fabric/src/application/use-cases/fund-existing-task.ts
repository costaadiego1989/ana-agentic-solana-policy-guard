import type { Task, Treasury } from "@colosseum/shared";
import { fundExistingTaskFromTreasury } from "../../domain/fund-existing-task-from-treasury.js";
import type { TaskRepository, TaskVaultGateway, TreasuryRepository } from "../ports.js";

export type FundExistingTaskDependencies = {
  taskRepository: TaskRepository;
  treasuryRepository: TreasuryRepository;
  taskVaultGateway: TaskVaultGateway;
};

export type FundExistingTaskInput = {
  taskId: string;
  amount: number;
};

export type FundExistingTaskOutput = {
  task: Task;
  treasury: Treasury;
  fundedAmount: number;
};

export function createFundExistingTaskUseCase(dependencies: FundExistingTaskDependencies) {
  return async function fundExistingTask(
    input: FundExistingTaskInput
  ): Promise<FundExistingTaskOutput> {
    const task = await dependencies.taskRepository.findTaskById(input.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    const treasury = await dependencies.treasuryRepository.getTreasury();
    const result = fundExistingTaskFromTreasury(task, treasury, input.amount);

    await dependencies.taskVaultGateway.fundVault({
      vaultId: task.vaultId,
      amount: input.amount
    });
    await dependencies.taskRepository.updateTask(result.fundedTask);
    await dependencies.treasuryRepository.saveTreasury(result.fundedTreasury);

    return {
      task: result.fundedTask,
      treasury: result.fundedTreasury,
      fundedAmount: input.amount
    };
  };
}
