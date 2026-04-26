import type {
  CreateTreasuryFundingSourceInput,
  TreasuryFundingSource
} from "@colosseum/shared";
import { InvalidTreasuryFundingSourceError } from "./treasury-operations-errors.js";

export function createTreasuryFundingSource(
  input: CreateTreasuryFundingSourceInput,
  context: {
    id: string;
    nowIso: string;
  }
): TreasuryFundingSource {
  if (!input.label.trim()) {
    throw new InvalidTreasuryFundingSourceError();
  }

  return {
    id: context.id,
    label: input.label.trim(),
    type: input.type,
    status: "active",
    externalAddress: input.externalAddress?.trim() || undefined,
    createdAt: context.nowIso
  };
}
