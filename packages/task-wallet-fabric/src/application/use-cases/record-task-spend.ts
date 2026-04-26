import type { Task } from "@colosseum/shared";
import { applyTaskSpend } from "../../domain/apply-task-spend.js";
import type { TaskRepository } from "../ports.js";

export type RecordTaskSpendDependencies = {
  taskRepository: TaskRepository;
};

export function createRecordTaskSpendUseCase(dependencies: RecordTaskSpendDependencies) {
  return async function recordTaskSpend(input: {
    taskId: string;
    amount: number;
  }): Promise<Task> {
    const task = await dependencies.taskRepository.findTaskById(input.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    const updatedTask = applyTaskSpend(task, input.amount);
    await dependencies.taskRepository.updateTask(updatedTask);
    return updatedTask;
  };
}
