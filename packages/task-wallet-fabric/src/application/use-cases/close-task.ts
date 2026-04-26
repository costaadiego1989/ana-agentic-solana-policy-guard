import type { Task, Treasury } from "@colosseum/shared";
import { closeTaskAndRefund } from "../../domain/close-task-and-refund.js";
import type {
  Clock,
  SolanaTokenGateway,
  TaskRepository,
  TaskVaultGateway,
  TreasuryRepository
} from "../ports.js";

export type CloseTaskDependencies = {
  taskRepository: TaskRepository;
  treasuryRepository: TreasuryRepository;
  taskVaultGateway: TaskVaultGateway;
  solanaTokenGateway: SolanaTokenGateway;
  clock: Clock;
};

export type CloseTaskOutput = {
  task: Task;
  treasury: Treasury;
  refundedAmount: number;
};

export function createCloseTaskUseCase(dependencies: CloseTaskDependencies) {
  return async function closeTask(input: { taskId: string }): Promise<CloseTaskOutput> {
    const task = await dependencies.taskRepository.findTaskById(input.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    const treasury = await dependencies.treasuryRepository.getTreasury();
    const result = closeTaskAndRefund(task, treasury, dependencies.clock.now().toISOString());

    await dependencies.solanaTokenGateway.refundToTreasury({
      vaultId: task.vaultId,
      amount: result.refundedAmount
    });
    await dependencies.taskVaultGateway.closeVault({ vaultId: task.vaultId });
    await dependencies.taskRepository.updateTask(result.closedTask);
    await dependencies.treasuryRepository.saveTreasury(result.refundedTreasury);

    return {
      task: result.closedTask,
      treasury: result.refundedTreasury,
      refundedAmount: result.refundedAmount
    };
  };
}
