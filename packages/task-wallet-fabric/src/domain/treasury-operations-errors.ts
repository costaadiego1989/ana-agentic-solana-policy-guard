export class InvalidTreasuryFundingSourceError extends Error {
  constructor() {
    super("Treasury funding source label is required.");
  }
}

export class TreasuryFundingSourceNotFoundError extends Error {
  constructor() {
    super("Treasury funding source not found.");
  }
}

export class TreasuryFundingSourceDisabledError extends Error {
  constructor() {
    super("Treasury funding source is disabled.");
  }
}

export class InvalidTreasuryDepositAmountError extends Error {
  constructor() {
    super("Treasury deposit amount must be positive.");
  }
}

export class TreasuryDepositIntentNotFoundError extends Error {
  constructor() {
    super("Treasury deposit intent not found.");
  }
}

export class TreasuryDepositIntentExpiredError extends Error {
  constructor() {
    super("Deposit intent expired.");
  }
}

export class TreasuryDepositIntentNotConfirmableError extends Error {
  constructor() {
    super("Deposit intent cannot be confirmed.");
  }
}
