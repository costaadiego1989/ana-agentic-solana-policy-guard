export class InsufficientTreasuryBalanceError extends Error {
  constructor() {
    super("Treasury does not have enough balance to fund the task.");
  }
}

export class InvalidTaskFundingAmountError extends Error {
  constructor() {
    super("Task funding amount must be positive.");
  }
}

export class TaskAlreadyClosedError extends Error {
  constructor() {
    super("Task is already closed.");
  }
}

export class TaskSpendExceedsBudgetError extends Error {
  constructor() {
    super("Task spend exceeds the remaining budget.");
  }
}
