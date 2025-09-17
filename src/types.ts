export interface LightningInvoiceRequest {
  amount_sats: number;
  description: string;
}

export interface LightningInvoiceResponse {
  success: boolean;
  error?: string;
}

export interface VoltageApiRequest {
  amount_msats: number;
  currency: string;
  description: string;
  id: string;
  payment_kind: string;
  wallet_id: string;
}

export interface VoltageApiError {
  message: string;
  status: number;
}
