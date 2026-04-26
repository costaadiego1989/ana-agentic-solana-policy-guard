import type { PurchaseRequestInput, Vendor } from "@colosseum/shared";

export type NormalizedPurchase = PurchaseRequestInput & {
  x402Endpoint: string;
};

export function getVendorById(vendors: Vendor[], vendorId: string): Vendor | undefined {
  return vendors.find((vendor) => vendor.id === vendorId);
}

export function normalizePurchase(
  request: PurchaseRequestInput,
  vendor: Vendor
): NormalizedPurchase {
  return {
    ...request,
    tool: request.tool || vendor.defaultTool,
    x402Endpoint: vendor.endpoint
  };
}
