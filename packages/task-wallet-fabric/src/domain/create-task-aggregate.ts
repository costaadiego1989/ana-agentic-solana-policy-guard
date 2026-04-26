import type { CreateTaskInput, Task } from "@colosseum/shared";

export type TaskIdFactory = () => string;
export type VaultIdFactory = () => string;
export type TimestampFactory = () => string;

export function createTaskAggregate(
  input: CreateTaskInput,
  dependencies: {
    createTaskId: TaskIdFactory;
    createVaultId: VaultIdFactory;
    nowIso: TimestampFactory;
  }
): Task {
  return {
    id: dependencies.createTaskId(),
    name: input.name,
    agentName: input.agentName,
    budgetTotal: input.budget,
    budgetRemaining: input.budget,
    status: "open",
    vaultId: dependencies.createVaultId(),
    allowedVendorIds: input.allowedVendorIds,
    createdAt: dependencies.nowIso()
  };
}
