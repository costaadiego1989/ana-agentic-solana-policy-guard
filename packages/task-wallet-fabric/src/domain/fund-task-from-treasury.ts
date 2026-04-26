import type { Treasury } from "@colosseum/shared";
import { InsufficientTreasuryBalanceError } from "./task-wallet-errors.js";

export function fundTaskFromTreasury(treasury: Treasury, amount: number): Treasury {
  if (treasury.balance < amount) {
    throw new InsufficientTreasuryBalanceError();
  }

  return {
    ...treasury,
    balance: treasury.balance - amount
  };
}
