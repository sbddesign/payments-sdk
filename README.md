# Voltage Payments SDK

A TypeScript SDK for the Voltage Payments API that simplifies Lightning Network payment creation.

## Installation

```bash
npm install @sbddesign/voltage-payments-sdk
```

## Setup

Before using the SDK, you need to configure your Voltage API credentials. The SDK uses the `X-Api-Key` header for authentication. You can configure credentials in two ways:

### Option 1: Using a .env file (Recommended)

Create a `.env` file in your project root:

```bash
VOLTAGE_ORGANIZATION_ID=your_organization_id
VOLTAGE_ENVIRONMENT_ID=your_environment_id
VOLTAGE_WALLET_ID=your_wallet_id
VOLTAGE_API_KEY=your_api_key
VOLTAGE_API_BASE_URL=https://voltageapi.com  # Optional, defaults to this value
```

### Option 2: Environment variables

```bash
export VOLTAGE_ORGANIZATION_ID="your_organization_id"
export VOLTAGE_ENVIRONMENT_ID="your_environment_id"
export VOLTAGE_WALLET_ID="your_wallet_id"
export VOLTAGE_API_KEY="your_api_key"
export VOLTAGE_API_BASE_URL="https://voltageapi.com"  # Optional
```

## Usage

### Quick Start

```typescript
import { getLightningInvoice } from '@sbddesign/voltage-payments-sdk';

// Create a Lightning invoice for 1000 sats
const result = await getLightningInvoice(1000, 'Payment description');

if (result === true) {
  console.log('Invoice created successfully!');
} else {
  console.log('Error:', result);
}
```

### Using the SDK Class

```typescript
import { VoltagePaymentsSDK } from '@sbddesign/voltage-payments-sdk';

const sdk = new VoltagePaymentsSDK();
const result = await sdk.getLightningInvoice(500, 'Another payment');
```

### Custom Configuration

```typescript
import { VoltagePaymentsSDK, VoltageConfig } from '@sbddesign/voltage-payments-sdk';

const config: VoltageConfig = {
  organizationId: 'your-org-id',
  environmentId: 'your-env-id',
  walletId: 'your-wallet-id',
  apiBaseUrl: 'https://voltageapi.com' // Optional
};

const sdk = new VoltagePaymentsSDK(config);
```

## API Reference

### `getLightningInvoice(amountSats: number, description: string): Promise<boolean | string>`

Creates a Lightning invoice for the specified amount and description.

**Parameters:**
- `amountSats`: Amount in satoshis (will be converted to millisatoshis internally)
- `description`: Description for the payment

**Returns:**
- `true` if the API returns status 202 (success)
- `string` containing the error message if the API returns any other status

## Demo

Run the demo script to test the SDK:

```bash
# Option 1: Using .env file (recommended)
# Create a .env file with your credentials, then:
npm run demo

# Option 2: Using environment variables
export VOLTAGE_ORGANIZATION_ID="your_org_id"
export VOLTAGE_ENVIRONMENT_ID="your_env_id"
export VOLTAGE_WALLET_ID="your_wallet_id"
npm run demo
```

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Run in development mode (watch)
npm run dev

# Run demo
npm run demo
```

## License

MIT
