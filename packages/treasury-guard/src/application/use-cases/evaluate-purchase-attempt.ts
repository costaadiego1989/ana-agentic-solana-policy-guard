import type { PurchaseDecision, Task, Vendor } from "@colosseum/shared";
import { evaluateTreasuryGuardPolicy } from "../../domain/evaluate-treasury-guard-policy.js";
import type {
  Clock,
  PurchaseAttemptReader,
  TaskReader,
  TreasuryReader,
  VendorReader
} from "../ports.js";

export type EvaluatePurchaseAttemptInput = {
  taskId: string;
  vendorId: string;
  amount: number;
};

export type EvaluatePurchaseAttemptOutput = {
  allowed: boolean;
  decision: PurchaseDecision;
  task: Task | null;
  vendor: Vendor | null;
};

export type EvaluatePurchaseAttemptDependencies = {
  treasuryReader: TreasuryReader;
  taskReader: TaskReader;
  vendorReader: VendorReader;
  purchaseAttemptReader: PurchaseAttemptReader;
  clock: Clock;
};

export function createEvaluatePurchaseAttemptUseCase(
  dependencies: EvaluatePurchaseAttemptDependencies
) {
  return async function evaluatePurchaseAttemptUseCase(
    input: EvaluatePurchaseAttemptInput
  ): Promise<EvaluatePurchaseAttemptOutput> {
    const [treasury, task, vendor] = await Promise.all([
      dependencies.treasuryReader.getTreasury(),
      dependencies.taskReader.findTaskById(input.taskId),
      dependencies.vendorReader.findVendorById(input.vendorId)
    ]);

    const isoDate = dependencies.clock.now().toISOString().slice(0, 10);
    const completedAttempts = task
      ? await dependencies.purchaseAttemptReader.findCompletedAttemptsForTaskOnDate(task.id, isoDate)
      : [];

    const completedSpendToday = completedAttempts.reduce(
      (total, attempt) => total + attempt.amount,
      0
    );

    const policyResult = evaluateTreasuryGuardPolicy({
      treasuryPaused: treasury.paused,
      task,
      vendor,
      requestedAmount: input.amount,
      completedSpendToday
    });

    return {
      ...policyResult,
      task,
      vendor
    };
  };
}
