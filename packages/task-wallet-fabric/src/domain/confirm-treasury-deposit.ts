import type { Treasury, TreasuryDepositIntent } from "@colosseum/shared";
import {
  TreasuryDepositIntentExpiredError,
  TreasuryDepositIntentNotConfirmableError
} from "./treasury-operations-errors.js";

export type ConfirmTreasuryDepositOutput = {
  treasury: Treasury;
  depositIntent: TreasuryDepositIntent;
  creditedAmount: number;
};

export function confirmTreasuryDeposit(
  input: {
    treasury: Treasury;
    depositIntent: TreasuryDepositIntent;
    transactionSignature: string;
    now: Date;
  }
): ConfirmTreasuryDepositOutput {
  if (input.depositIntent.status === "confirmed") {
    return {
      treasury: input.treasury,
      depositIntent: input.depositIntent,
      creditedAmount: 0
    };
  }

  if (input.depositIntent.status !== "pending") {
    throw new TreasuryDepositIntentNotConfirmableError();
  }

  if (new Date(input.depositIntent.expiresAt).getTime() < input.now.getTime()) {
    throw new TreasuryDepositIntentExpiredError();
  }

  return {
    treasury: {
      ...input.treasury,
      balance: input.treasury.balance + input.depositIntent.amount
    },
    depositIntent: {
      ...input.depositIntent,
      status: "confirmed",
      confirmedAt: input.now.toISOString(),
      transactionSignature: input.transactionSignature
    },
    creditedAmount: input.depositIntent.amount
  };
}
