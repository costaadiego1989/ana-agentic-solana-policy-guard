import type { CreateTaskInput, Task, Treasury } from "@colosseum/shared";
import { createTaskAggregate } from "../../domain/create-task-aggregate.js";
import { fundTaskFromTreasury } from "../../domain/fund-task-from-treasury.js";
import type {
  Clock,
  IdGenerator,
  TaskRepository,
  TaskVaultGateway,
  TreasuryRepository
} from "../ports.js";

export type CreateFundedTaskDependencies = {
  taskRepository: TaskRepository;
  treasuryRepository: TreasuryRepository;
  taskVaultGateway: TaskVaultGateway;
  idGenerator: IdGenerator;
  clock: Clock;
};

export type CreateFundedTaskOutput = {
  task: Task;
  treasury: Treasury;
};

export function createCreateFundedTaskUseCase(dependencies: CreateFundedTaskDependencies) {
  return async function createFundedTask(input: CreateTaskInput): Promise<CreateFundedTaskOutput> {
    const taskId = dependencies.idGenerator.nextTaskId();
    const vault = await dependencies.taskVaultGateway.createVault(taskId);

    const task = createTaskAggregate(input, {
      createTaskId: () => taskId,
      createVaultId: () => vault.vaultId || dependencies.idGenerator.nextVaultId(),
      nowIso: () => dependencies.clock.now().toISOString()
    });

    const treasury = await dependencies.treasuryRepository.getTreasury();
    const fundedTreasury = fundTaskFromTreasury(treasury, input.budget);

    await dependencies.taskVaultGateway.fundVault({
      vaultId: task.vaultId,
      amount: input.budget
    });

    await dependencies.taskRepository.saveTask(task);
    await dependencies.treasuryRepository.saveTreasury(fundedTreasury);

    return {
      task,
      treasury: fundedTreasury
    };
  };
}
