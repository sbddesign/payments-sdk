import { config } from 'dotenv';

// Load environment variables from .env file
config();

export interface VoltageConfig {
  organizationId: string;
  environmentId: string;
  walletId: string;
  apiKey: string;
  apiBaseUrl?: string;
}

export function getConfigFromEnv(): VoltageConfig {
  const organizationId = process.env.VOLTAGE_ORGANIZATION_ID;
  const environmentId = process.env.VOLTAGE_ENVIRONMENT_ID;
  const walletId = process.env.VOLTAGE_WALLET_ID;
  const apiKey = process.env.VOLTAGE_API_KEY;

  if (!organizationId) {
    throw new Error('VOLTAGE_ORGANIZATION_ID environment variable is required. Please set it in your .env file or environment.');
  }
  if (!environmentId) {
    throw new Error('VOLTAGE_ENVIRONMENT_ID environment variable is required. Please set it in your .env file or environment.');
  }
  if (!walletId) {
    throw new Error('VOLTAGE_WALLET_ID environment variable is required. Please set it in your .env file or environment.');
  }
  if (!apiKey) {
    throw new Error('VOLTAGE_API_KEY environment variable is required. Please set it in your .env file or environment.');
  }

  return {
    organizationId,
    environmentId,
    walletId,
    apiKey,
    apiBaseUrl: process.env.VOLTAGE_API_BASE_URL || 'https://voltageapi.com'
  };
}
