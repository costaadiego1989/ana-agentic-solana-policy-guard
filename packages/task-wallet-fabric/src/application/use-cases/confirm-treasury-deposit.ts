import type {
  ConfirmTreasuryDepositInput,
  Treasury,
  TreasuryDepositIntent
} from "@colosseum/shared";
import { confirmTreasuryDeposit } from "../../domain/confirm-treasury-deposit.js";
import { TreasuryDepositIntentNotFoundError } from "../../domain/treasury-operations-errors.js";
import type { Clock, SolanaOnChainGateway, TreasuryDepositIntentRepository, TreasuryRepository } from "../ports.js";

export type ConfirmTreasuryDepositDependencies = {
  treasuryRepository: TreasuryRepository;
  depositIntentRepository: TreasuryDepositIntentRepository;
  solanaGateway: SolanaOnChainGateway;
  clock: Clock;
};

export type ConfirmTreasuryDepositUseCaseOutput = {
  treasury: Treasury;
  depositIntent: TreasuryDepositIntent;
  creditedAmount: number;
};

export function createConfirmTreasuryDepositUseCase(
  dependencies: ConfirmTreasuryDepositDependencies
) {
  return async function confirmDeposit(
    input: ConfirmTreasuryDepositInput
  ): Promise<ConfirmTreasuryDepositUseCaseOutput> {
    const depositIntent = await dependencies.depositIntentRepository.findDepositIntentById(
      input.depositIntentId
    );

    if (!depositIntent) {
      throw new TreasuryDepositIntentNotFoundError();
    }

    const existingIntent = await dependencies.depositIntentRepository.findDepositIntentBySignature(
      input.transactionSignature
    );
    if (existingIntent && existingIntent.id !== depositIntent.id) {
      throw new Error("Transaction signature already confirmed for another intent.");
    }

    const verification = await dependencies.solanaGateway.verifyTransaction({
      signature: input.transactionSignature,
      expectedDestination: depositIntent.destinationAddress,
      expectedAmount: depositIntent.amount,
    });

    if (!verification.valid) {
      throw new Error(`Solana verification failed: ${verification.error || "Invalid transaction"}`);
    }

    const treasury = await dependencies.treasuryRepository.getTreasury();
    const result = confirmTreasuryDeposit({
      treasury,
      depositIntent,
      transactionSignature: input.transactionSignature,
      now: dependencies.clock.now()
    });

    if (result.creditedAmount > 0) {
      await dependencies.treasuryRepository.saveTreasury(result.treasury);
      await dependencies.depositIntentRepository.saveDepositIntent(result.depositIntent);
    }

    return result;
  };
}
