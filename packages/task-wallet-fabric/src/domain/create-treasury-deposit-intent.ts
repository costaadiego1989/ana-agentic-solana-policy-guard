import type { TreasuryDepositIntent, TreasuryFundingSource } from "@colosseum/shared";
import {
  InvalidTreasuryDepositAmountError,
  TreasuryFundingSourceDisabledError
} from "./treasury-operations-errors.js";

export function createTreasuryDepositIntent(
  input: {
    id: string;
    treasuryId: string;
    fundingSource: TreasuryFundingSource;
    amount: number;
    network: string;
    destinationAddress: string;
    now: Date;
    depositTtlMinutes: number;
  }
): TreasuryDepositIntent {
  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new InvalidTreasuryDepositAmountError();
  }

  if (input.fundingSource.status !== "active") {
    throw new TreasuryFundingSourceDisabledError();
  }

  const expiresAt = new Date(input.now.getTime() + input.depositTtlMinutes * 60_000);

  return {
    id: input.id,
    treasuryId: input.treasuryId,
    fundingSourceId: input.fundingSource.id,
    amount: input.amount,
    asset: "USDC",
    network: input.network,
    destinationAddress: input.destinationAddress,
    status: "pending",
    createdAt: input.now.toISOString(),
    expiresAt: expiresAt.toISOString()
  };
}
