import axios, { AxiosResponse } from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { VoltageConfig } from './config';
import { VoltageApiRequest } from './types';

export class VoltageClient {
  private config: VoltageConfig;

  constructor(config: VoltageConfig) {
    this.config = config;
  }

  private getApiUrl(): string {
    return `${this.config.apiBaseUrl}/v1/organizations/${this.config.organizationId}/environments/${this.config.environmentId}/payments`;
  }

  async createLightningInvoice(amountSats: number, description: string): Promise<boolean | string> {
    try {
      const paymentId = uuidv4();
      const requestData: VoltageApiRequest = {
        amount_msats: amountSats * 1000, // Convert sats to msats
        currency: 'btc',
        description,
        id: paymentId,
        payment_kind: 'bolt11',
        wallet_id: this.config.walletId
      };


      const response: AxiosResponse = await axios.post(
        this.getApiUrl(),
        requestData,
        {
          headers: {
            'Content-Type': 'application/json',
            'X-Api-Key': this.config.apiKey
          }
        }
      );

      if (response.status === 202) {
        return true;
      } else {
        return `Unexpected status code: ${response.status}`;
      }
    } catch (error: any) {
      if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        let message = 'Unknown error';
        
        if (error.response.data) {
          if (typeof error.response.data === 'string') {
            message = error.response.data;
          } else if (error.response.data.message) {
            message = error.response.data.message;
          } else if (error.response.data.error) {
            if (typeof error.response.data.error === 'object' && error.response.data.error.detail) {
              if (typeof error.response.data.error.detail === 'object' && error.response.data.error.detail.message) {
                message = error.response.data.error.detail.message;
              } else {
                message = error.response.data.error.detail;
              }
            } else {
              message = error.response.data.error;
            }
          } else {
            message = JSON.stringify(error.response.data, null, 2);
          }
        }
        
        return `API Error (${status}): ${message}`;
      } else if (error.request) {
        // Request was made but no response received
        return `Network Error: No response from server`;
      } else {
        // Something else happened
        return `Error: ${error.message}`;
      }
    }
  }
}
