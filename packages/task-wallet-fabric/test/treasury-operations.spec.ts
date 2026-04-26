import test from "node:test";
import assert from "node:assert/strict";
import type {
  Treasury,
  TreasuryDepositIntent,
  TreasuryFundingSource
} from "@colosseum/shared";
import {
  createConfirmTreasuryDepositUseCase,
  createCreateTreasuryDepositIntentUseCase,
  createCreateTreasuryFundingSourceUseCase
} from "../src/index.js";

function createTreasuryOperationsDependencies() {
  let treasury: Treasury = {
    id: "treasury-main",
    balance: 500,
    paused: false
  };
  const fundingSources: TreasuryFundingSource[] = [];
  const deposits: TreasuryDepositIntent[] = [];

  return {
    treasuryRepository: {
      async getTreasury() {
        return treasury;
      },
      async saveTreasury(nextTreasury: Treasury) {
        treasury = nextTreasury;
        return nextTreasury;
      }
    },
    fundingSourceRepository: {
      async saveFundingSource(source: TreasuryFundingSource) {
        fundingSources.unshift(source);
        return source;
      },
      async findFundingSourceById(sourceId: string) {
        return fundingSources.find((source) => source.id === sourceId) ?? null;
      },
      async listFundingSources() {
        return fundingSources;
      }
    },
    depositIntentRepository: {
      async saveDepositIntent(intent: TreasuryDepositIntent) {
        const existingIndex = deposits.findIndex((deposit) => deposit.id === intent.id);

        if (existingIndex >= 0) {
          deposits.splice(existingIndex, 1, intent);
        } else {
          deposits.unshift(intent);
        }

        return intent;
      },
      async findDepositIntentById(intentId: string) {
        return deposits.find((deposit) => deposit.id === intentId) ?? null;
      },
      async listDepositIntents() {
        return deposits;
      }
    },
    idGenerator: {
      nextFundingSourceId: () => "fs-001",
      nextDepositIntentId: () => "dep-001"
    },
    clock: {
      now: () => new Date("2026-04-22T15:00:00.000Z")
    },
    get treasury() {
      return treasury;
    },
    fundingSources,
    deposits
  };
}

test("treasury operations create an enterprise funding source and a pending deposit without crediting balance", async () => {
  const dependencies = createTreasuryOperationsDependencies();
  const createFundingSource = createCreateTreasuryFundingSourceUseCase(dependencies);
  const createDepositIntent = createCreateTreasuryDepositIntentUseCase({
    ...dependencies,
    treasuryAddressProvider: {
      async getTreasuryDepositAddress() {
        return "TreasuryUSDC111111111111111111111111111111";
      }
    },
    network: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1",
    depositTtlMinutes: 30
  });

  const source = await createFundingSource({
    label: "Squads Finance Multisig",
    type: "squads_multisig",
    externalAddress: "Squads111111111111111111111111111111111"
  });
  const deposit = await createDepositIntent({
    fundingSourceId: source.id,
    amount: 250
  });

  assert.equal(source.status, "active");
  assert.equal(deposit.status, "pending");
  assert.equal(deposit.amount, 250);
  assert.equal(deposit.destinationAddress, "TreasuryUSDC111111111111111111111111111111");
  assert.equal(dependencies.treasury.balance, 500);
});

test("treasury deposit confirmation credits the company treasury exactly once", async () => {
  const dependencies = createTreasuryOperationsDependencies();
  const createFundingSource = createCreateTreasuryFundingSourceUseCase(dependencies);
  const createDepositIntent = createCreateTreasuryDepositIntentUseCase({
    ...dependencies,
    treasuryAddressProvider: {
      async getTreasuryDepositAddress() {
        return "TreasuryUSDC111111111111111111111111111111";
      }
    },
    network: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1",
    depositTtlMinutes: 30
  });
  const confirmDeposit = createConfirmTreasuryDepositUseCase(dependencies);

  const source = await createFundingSource({
    label: "MPC Custody",
    type: "custody_mpc"
  });
  const deposit = await createDepositIntent({
    fundingSourceId: source.id,
    amount: 250
  });

  const firstConfirmation = await confirmDeposit({
    depositIntentId: deposit.id,
    transactionSignature: "tx-sig-001"
  });
  const secondConfirmation = await confirmDeposit({
    depositIntentId: deposit.id,
    transactionSignature: "tx-sig-001"
  });

  assert.equal(firstConfirmation.treasury.balance, 750);
  assert.equal(secondConfirmation.treasury.balance, 750);
  assert.equal(firstConfirmation.depositIntent.status, "confirmed");
  assert.equal(secondConfirmation.depositIntent.status, "confirmed");
});

test("treasury deposit confirmation rejects expired intents before crediting funds", async () => {
  const dependencies = createTreasuryOperationsDependencies();
  const createFundingSource = createCreateTreasuryFundingSourceUseCase(dependencies);
  const createDepositIntent = createCreateTreasuryDepositIntentUseCase({
    ...dependencies,
    treasuryAddressProvider: {
      async getTreasuryDepositAddress() {
        return "TreasuryUSDC111111111111111111111111111111";
      }
    },
    network: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1",
    depositTtlMinutes: -1
  });
  const confirmDeposit = createConfirmTreasuryDepositUseCase(dependencies);

  const source = await createFundingSource({
    label: "Finance Phantom",
    type: "phantom_wallet"
  });
  const deposit = await createDepositIntent({
    fundingSourceId: source.id,
    amount: 250
  });

  await assert.rejects(
    () =>
      confirmDeposit({
        depositIntentId: deposit.id,
        transactionSignature: "tx-sig-001"
      }),
    /Deposit intent expired/
  );
  assert.equal(dependencies.treasury.balance, 500);
});
