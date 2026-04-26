import type { PurchaseAttempt, PurchaseDecision, Task, Treasury, Vendor } from "@colosseum/shared";
import {
  evaluateTreasuryGuardPolicy,
  type EvaluateTreasuryGuardPolicyInput,
  type EvaluateTreasuryGuardPolicyResult
} from "./domain/evaluate-treasury-guard-policy.js";

export * from "./application/ports.js";
export * from "./application/use-cases/evaluate-purchase-attempt.js";
export * from "./domain/evaluate-treasury-guard-policy.js";

export type PolicyDecision = EvaluateTreasuryGuardPolicyResult;

export type PolicyContext = {
  treasury: Treasury;
  task?: Task;
  vendor?: Vendor;
  amount: number;
  previousAttempts: PurchaseAttempt[];
};

export function evaluatePurchaseAttempt(context: PolicyContext): PolicyDecision {
  const completedSpendToday = context.previousAttempts
    .filter(
      (attempt) =>
        attempt.taskId === context.task?.id &&
        attempt.status === "completed" &&
        new Date(attempt.createdAt).toDateString() === new Date().toDateString()
    )
    .reduce((total, attempt) => total + attempt.amount, 0);

  const input: EvaluateTreasuryGuardPolicyInput = {
    treasuryPaused: context.treasury.paused,
    task: context.task ?? null,
    vendor: context.vendor ?? null,
    requestedAmount: context.amount,
    completedSpendToday
  };

  return evaluateTreasuryGuardPolicy(input);
}
