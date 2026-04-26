import type {
  CreateTreasuryFundingSourceInput,
  TreasuryFundingSource
} from "@colosseum/shared";
import { createTreasuryFundingSource } from "../../domain/create-treasury-funding-source.js";
import type {
  Clock,
  TreasuryFundingSourceRepository,
  TreasuryOperationsIdGenerator
} from "../ports.js";

export type CreateTreasuryFundingSourceDependencies = {
  fundingSourceRepository: TreasuryFundingSourceRepository;
  idGenerator: Pick<TreasuryOperationsIdGenerator, "nextFundingSourceId">;
  clock: Clock;
};

export function createCreateTreasuryFundingSourceUseCase(
  dependencies: CreateTreasuryFundingSourceDependencies
) {
  return async function createFundingSource(
    input: CreateTreasuryFundingSourceInput
  ): Promise<TreasuryFundingSource> {
    const source = createTreasuryFundingSource(input, {
      id: dependencies.idGenerator.nextFundingSourceId(),
      nowIso: dependencies.clock.now().toISOString()
    });

    return dependencies.fundingSourceRepository.saveFundingSource(source);
  };
}
