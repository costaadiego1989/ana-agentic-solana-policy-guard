import type {
  Task,
  Treasury,
  TreasuryDepositIntent,
  TreasuryFundingSource
} from "@colosseum/shared";

export interface TaskRepository {
  saveTask(task: Task): Task | Promise<Task>;
  updateTask(task: Task): Task | Promise<Task>;
  findTaskById(taskId: string): Task | null | Promise<Task | null>;
}

export interface TreasuryRepository {
  getTreasury(): Treasury | Promise<Treasury>;
  saveTreasury(treasury: Treasury): Treasury | Promise<Treasury>;
}

export interface TreasuryFundingSourceRepository {
  saveFundingSource(
    source: TreasuryFundingSource
  ): TreasuryFundingSource | Promise<TreasuryFundingSource>;
  findFundingSourceById(
    sourceId: string
  ): TreasuryFundingSource | null | Promise<TreasuryFundingSource | null>;
  listFundingSources(): TreasuryFundingSource[] | Promise<TreasuryFundingSource[]>;
}

export interface TreasuryDepositIntentRepository {
  saveDepositIntent(
    intent: TreasuryDepositIntent
  ): TreasuryDepositIntent | Promise<TreasuryDepositIntent>;
  findDepositIntentById(
    intentId: string
  ): TreasuryDepositIntent | null | Promise<TreasuryDepositIntent | null>;
  findDepositIntentBySignature(
    signature: string
  ): TreasuryDepositIntent | null | Promise<TreasuryDepositIntent | null>;
  listDepositIntents(): TreasuryDepositIntent[] | Promise<TreasuryDepositIntent[]>;
}

export interface SolanaOnChainGateway {
  verifyTransaction(input: {
    signature: string;
    expectedDestination: string;
    expectedAmount: number;
    expectedMint?: string;
  }): Promise<{ valid: boolean; error?: string }>;
}

export interface TreasuryAddressProvider {
  getTreasuryDepositAddress(): string | Promise<string>;
}

export interface TaskVaultGateway {
  createVault(taskId: string): { vaultId: string } | Promise<{ vaultId: string }>;
  fundVault(input: { vaultId: string; amount: number }):
    | { fundedAmount: number }
    | Promise<{ fundedAmount: number }>;
  closeVault(input: { vaultId: string }):
    | { closed: true }
    | Promise<{ closed: true }>;
}

export interface SolanaTokenGateway {
  refundToTreasury(input: {
    vaultId: string;
    amount: number;
  }): { refundedAmount: number } | Promise<{ refundedAmount: number }>;
}

export interface IdGenerator {
  nextTaskId(): string;
  nextVaultId(): string;
}

export interface TreasuryOperationsIdGenerator {
  nextFundingSourceId(): string;
  nextDepositIntentId(): string;
}

export interface Clock {
  now(): Date;
}
