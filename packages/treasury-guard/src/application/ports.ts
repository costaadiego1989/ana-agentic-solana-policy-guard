import type { PurchaseAttempt, Task, Treasury, Vendor } from "@colosseum/shared";

export interface TreasuryReader {
  getTreasury(): Treasury | Promise<Treasury>;
}

export interface TaskReader {
  findTaskById(taskId: string): Task | null | Promise<Task | null>;
}

export interface VendorReader {
  findVendorById(vendorId: string): Vendor | null | Promise<Vendor | null>;
}

export interface PurchaseAttemptReader {
  findCompletedAttemptsForTaskOnDate(
    taskId: string,
    isoDate: string
  ): PurchaseAttempt[] | Promise<PurchaseAttempt[]>;
}

export interface Clock {
  now(): Date;
}
