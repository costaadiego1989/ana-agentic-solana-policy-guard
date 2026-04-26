import {
  dailyLimitUsd,
  perCallLimitUsd,
  type PurchaseDecision,
  type Task,
  type Vendor
} from "@colosseum/shared";

export type EvaluateTreasuryGuardPolicyInput = {
  treasuryPaused: boolean;
  task: Task | null;
  vendor: Vendor | null;
  requestedAmount: number;
  completedSpendToday: number;
  configuredPerCallLimitUsd?: number;
  configuredDailyLimitUsd?: number;
};

export type EvaluateTreasuryGuardPolicyResult = {
  allowed: boolean;
  decision: PurchaseDecision;
};

export function evaluateTreasuryGuardPolicy(
  input: EvaluateTreasuryGuardPolicyInput
): EvaluateTreasuryGuardPolicyResult {
  const perCallLimit = input.configuredPerCallLimitUsd ?? perCallLimitUsd;
  const dailyLimit = input.configuredDailyLimitUsd ?? dailyLimitUsd;

  if (input.treasuryPaused) {
    return { allowed: false, decision: "SYSTEM_PAUSED" };
  }

  if (!input.task) {
    return { allowed: false, decision: "TASK_NOT_FOUND" };
  }

  if (input.task.status === "closed") {
    return { allowed: false, decision: "TASK_CLOSED" };
  }

  if (!input.vendor) {
    return { allowed: false, decision: "VENDOR_BLOCKED" };
  }

  if (input.vendor.status === "blocked") {
    return { allowed: false, decision: "VENDOR_BLOCKED" };
  }

  if (!input.task.allowedVendorIds.includes(input.vendor.id)) {
    return { allowed: false, decision: "VENDOR_NOT_ALLOWED" };
  }

  if (input.requestedAmount > perCallLimit) {
    return { allowed: false, decision: "AMOUNT_EXCEEDS_CALL_LIMIT" };
  }

  if (input.completedSpendToday + input.requestedAmount > dailyLimit) {
    return { allowed: false, decision: "AMOUNT_EXCEEDS_DAILY_LIMIT" };
  }

  if (input.requestedAmount > input.task.budgetRemaining) {
    return { allowed: false, decision: "TASK_BUDGET_EXCEEDED" };
  }

  return { allowed: true, decision: "APPROVED" };
}
