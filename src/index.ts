import { VoltageClient } from './voltage-client';
import { getConfigFromEnv, VoltageConfig } from './config';
import { LightningInvoiceRequest, LightningInvoiceResponse } from './types';

// Main SDK class
export class VoltagePaymentsSDK {
  private client: VoltageClient;

  constructor(config?: VoltageConfig) {
    const finalConfig = config || getConfigFromEnv();
    this.client = new VoltageClient(finalConfig);
  }

  /**
   * Creates a Lightning invoice for the specified amount and description
   * @param amountSats - Amount in satoshis
   * @param description - Description for the payment
   * @returns Promise<boolean | string> - true if successful (202), error message otherwise
   */
  async getLightningInvoice(amountSats: number, description: string): Promise<boolean | string> {
    return this.client.createLightningInvoice(amountSats, description);
  }
}

// Convenience function for quick usage
export async function getLightningInvoice(amountSats: number, description: string): Promise<boolean | string> {
  const sdk = new VoltagePaymentsSDK();
  return sdk.getLightningInvoice(amountSats, description);
}

// Export types
export * from './types';
export * from './config';
export { VoltageClient } from './voltage-client';
