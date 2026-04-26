export type Treasury = {
  id: string;
  balance: number;
  paused: boolean;
};

export type TreasuryFundingSourceType =
  | "phantom_wallet"
  | "squads_multisig"
  | "custody_mpc"
  | "bank_wire";

export type TreasuryFundingSourceStatus = "active" | "disabled";

export type TreasuryFundingSource = {
  id: string;
  label: string;
  type: TreasuryFundingSourceType;
  status: TreasuryFundingSourceStatus;
  externalAddress?: string;
  createdAt: string;
};

export type TreasuryDepositStatus = "pending" | "confirmed" | "expired" | "cancelled";

export type TreasuryDepositIntent = {
  id: string;
  treasuryId: string;
  fundingSourceId: string;
  amount: number;
  asset: "USDC";
  network: string;
  destinationAddress: string;
  status: TreasuryDepositStatus;
  createdAt: string;
  expiresAt: string;
  confirmedAt?: string;
  transactionSignature?: string;
};

export type TaskStatus = "open" | "closed";

export type VendorStatus = "approved" | "blocked";

export type VendorKind = "mcp-tool" | "api-service";

export type Task = {
  id: string;
  name: string;
  agentName: string;
  budgetTotal: number;
  budgetRemaining: number;
  status: TaskStatus;
  vaultId: string;
  allowedVendorIds: string[];
  createdAt: string;
  closedAt?: string;
};

export type Vendor = {
  id: string;
  name: string;
  status: VendorStatus;
  kind: VendorKind;
  endpoint: string;
  defaultTool: string;
  payToAddress?: string;
  x402Network?: string;
};

export type PurchaseDecision =
  | "APPROVED"
  | "DENIED"
  | "SYSTEM_PAUSED"
  | "TASK_NOT_FOUND"
  | "TASK_CLOSED"
  | "TASK_BUDGET_EXCEEDED"
  | "VENDOR_NOT_ALLOWED"
  | "VENDOR_BLOCKED"
  | "AMOUNT_EXCEEDS_CALL_LIMIT"
  | "AMOUNT_EXCEEDS_DAILY_LIMIT";

export type PurchaseStatus = "pending" | "completed" | "rejected" | "failed";

export type PurchaseAttempt = {
  id: string;
  taskId: string;
  vendorId: string;
  tool: string;
  amount: number;
  decision: PurchaseDecision;
  status: PurchaseStatus;
  createdAt: string;
  x402Endpoint?: string;
  paymentTransactionSignature?: string;
  paymentNetwork?: string;
  errorMessage?: string;
};

export type ActivityType =
  | "treasury_funding_source_created"
  | "treasury_deposit_intent_created"
  | "treasury_deposit_confirmed"
  | "task_created"
  | "task_funded"
  | "purchase_approved"
  | "purchase_denied"
  | "purchase_failed"
  | "treasury_paused"
  | "treasury_unpaused"
  | "task_closed"
  | "refund_completed";

export type ActivityEvent = {
  id: string;
  type: ActivityType;
  message: string;
  createdAt: string;
  metadata?: Record<string, string | number | boolean | null>;
};

export type DemoState = {
  treasury: Treasury;
  treasuryFundingSources: TreasuryFundingSource[];
  treasuryDepositIntents: TreasuryDepositIntent[];
  tasks: Task[];
  vendors: Vendor[];
  purchaseAttempts: PurchaseAttempt[];
  activity: ActivityEvent[];
};

export type CreateTaskInput = {
  name: string;
  agentName: string;
  budget: number;
  allowedVendorIds: string[];
};

export type PurchaseRequestInput = {
  taskId: string;
  vendorId: string;
  tool: string;
  amount: number;
};

export type CreateTreasuryFundingSourceInput = {
  label: string;
  type: TreasuryFundingSourceType;
  externalAddress?: string;
};

export type CreateTreasuryDepositIntentInput = {
  fundingSourceId: string;
  amount: number;
};

export type ConfirmTreasuryDepositInput = {
  depositIntentId: string;
  transactionSignature: string;
};

export type CreateVendorInput = {
  name: string;
  kind: VendorKind;
  endpoint?: string;
  defaultTool?: string;
  status?: VendorStatus;
  payToAddress?: string;
  x402Network?: string;
};

export const perCallLimitUsd = 20;
export const dailyLimitUsd = 50;
export const defaultVendorPayToAddress = "FnHyam9w4NZoWR6mKN1CuGBritdsEWZQa4Z4oawLZGxa";

export const seedVendors: Vendor[] = [
  {
    id: "vendor-helius",
    name: "Helius MCP",
    status: "approved",
    kind: "mcp-tool",
    endpoint: "http://127.0.0.1:3001/vendor-api/vendor-helius/execute",
    defaultTool: "wallet-intelligence",
    payToAddress: defaultVendorPayToAddress,
    x402Network: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1"
  },
  {
    id: "vendor-rogue",
    name: "Rogue Data Scraper",
    status: "blocked",
    kind: "api-service",
    endpoint: "http://127.0.0.1:3001/vendor-api/vendor-rogue/execute",
    defaultTool: "shadow-enrichment",
    payToAddress: defaultVendorPayToAddress,
    x402Network: "solana:EtWTRABZaYq6iMfeYKouRu166VU2xqa1"
  }
];
