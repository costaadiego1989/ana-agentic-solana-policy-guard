import type {
  CreateTreasuryDepositIntentInput,
  TreasuryDepositIntent
} from "@colosseum/shared";
import { createTreasuryDepositIntent } from "../../domain/create-treasury-deposit-intent.js";
import { TreasuryFundingSourceNotFoundError } from "../../domain/treasury-operations-errors.js";
import type {
  Clock,
  TreasuryAddressProvider,
  TreasuryDepositIntentRepository,
  TreasuryFundingSourceRepository,
  TreasuryOperationsIdGenerator,
  TreasuryRepository
} from "../ports.js";

export type CreateTreasuryDepositIntentDependencies = {
  treasuryRepository: TreasuryRepository;
  fundingSourceRepository: TreasuryFundingSourceRepository;
  depositIntentRepository: TreasuryDepositIntentRepository;
  treasuryAddressProvider: TreasuryAddressProvider;
  idGenerator: Pick<TreasuryOperationsIdGenerator, "nextDepositIntentId">;
  clock: Clock;
  network: string;
  depositTtlMinutes: number;
};

export function createCreateTreasuryDepositIntentUseCase(
  dependencies: CreateTreasuryDepositIntentDependencies
) {
  return async function createDepositIntent(
    input: CreateTreasuryDepositIntentInput
  ): Promise<TreasuryDepositIntent> {
    const [treasury, fundingSource, destinationAddress] = await Promise.all([
      dependencies.treasuryRepository.getTreasury(),
      dependencies.fundingSourceRepository.findFundingSourceById(input.fundingSourceId),
      dependencies.treasuryAddressProvider.getTreasuryDepositAddress()
    ]);

    if (!fundingSource) {
      throw new TreasuryFundingSourceNotFoundError();
    }

    const depositIntent = createTreasuryDepositIntent({
      id: dependencies.idGenerator.nextDepositIntentId(),
      treasuryId: treasury.id,
      fundingSource,
      amount: input.amount,
      network: dependencies.network,
      destinationAddress,
      now: dependencies.clock.now(),
      depositTtlMinutes: dependencies.depositTtlMinutes
    });

    return dependencies.depositIntentRepository.saveDepositIntent(depositIntent);
  };
}
