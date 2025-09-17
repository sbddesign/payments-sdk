#!/usr/bin/env ts-node

import { getLightningInvoice, VoltagePaymentsSDK } from '../src/index';

async function runDemo() {
  console.log('🚀 Voltage Payments SDK Demo');
  console.log('============================\n');

  // Check if required environment variables are set
  const requiredEnvVars = [
    'VOLTAGE_ORGANIZATION_ID',
    'VOLTAGE_ENVIRONMENT_ID', 
    'VOLTAGE_WALLET_ID',
    'VOLTAGE_API_KEY'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Missing required environment variables:');
    missingVars.forEach(varName => console.error(`   - ${varName}`));
    console.error('\nPlease create a .env file in the project root with the following content:');
    console.error('');
    console.error('VOLTAGE_ORGANIZATION_ID=your_organization_id_here');
    console.error('VOLTAGE_ENVIRONMENT_ID=your_environment_id_here');
    console.error('VOLTAGE_WALLET_ID=your_wallet_id_here');
    console.error('VOLTAGE_API_KEY=your_api_key_here');
    console.error('');
    console.error('Or set them as environment variables:');
    console.error('  export VOLTAGE_ORGANIZATION_ID="your-org-id"');
    console.error('  export VOLTAGE_ENVIRONMENT_ID="your-env-id"');
    console.error('  export VOLTAGE_WALLET_ID="your-wallet-id"');
    console.error('  export VOLTAGE_API_KEY="your-api-key"');
    process.exit(1);
  }

  console.log('✅ Environment variables configured');
  console.log(`   Organization ID: ${process.env.VOLTAGE_ORGANIZATION_ID}`);
  console.log(`   Environment ID: ${process.env.VOLTAGE_ENVIRONMENT_ID}`);
  console.log(`   Wallet ID: ${process.env.VOLTAGE_WALLET_ID}`);
  console.log(`   API Key: ${process.env.VOLTAGE_API_KEY?.substring(0, 8)}...`); // Show only first 8 chars for security
  console.log('');
  
  // Check if using placeholder values
  if (process.env.VOLTAGE_ORGANIZATION_ID === 'your_organization_id_here' || 
      process.env.VOLTAGE_ENVIRONMENT_ID === 'your_environment_id_here' ||
      process.env.VOLTAGE_WALLET_ID === 'your_wallet_id_here' ||
      process.env.VOLTAGE_API_KEY === 'your_api_key_here') {
    console.log('⚠️  Note: You are using placeholder values. Replace them with your actual Voltage API credentials to test the API calls.');
    console.log('');
  }

  // Demo 1: Using the convenience function
  console.log('📝 Demo 1: Using convenience function');
  console.log('Creating Lightning invoice for 1000 sats...');
  
  try {
    const result1 = await getLightningInvoice(1000, 'Demo payment from convenience function');
    
    if (result1 === true) {
      console.log('✅ Success! Lightning invoice created (Status: 202)');
    } else {
      console.log(`❌ Error: ${result1}`);
    }
  } catch (error) {
    console.log(`❌ Exception: ${error}`);
  }

  console.log('\n' + '='.repeat(50) + '\n');

  // Demo 2: Using the SDK class
  console.log('📝 Demo 2: Using SDK class');
  console.log('Creating Lightning invoice for 500 sats...');
  
  try {
    const sdk = new VoltagePaymentsSDK();
    const result2 = await sdk.getLightningInvoice(500, 'Demo payment from SDK class');
    
    if (result2 === true) {
      console.log('✅ Success! Lightning invoice created (Status: 202)');
    } else {
      console.log(`❌ Error: ${result2}`);
    }
  } catch (error) {
    console.log(`❌ Exception: ${error}`);
  }

  console.log('\n' + '='.repeat(50) + '\n');

  // Demo 3: Error handling
  console.log('📝 Demo 3: Error handling (invalid amount)');
  console.log('Creating Lightning invoice with 0 sats (should fail)...');
  
  try {
    const result3 = await getLightningInvoice(0, 'Invalid amount test');
    
    if (result3 === true) {
      console.log('✅ Success! Lightning invoice created (Status: 202)');
    } else {
      console.log(`❌ Error (expected): ${result3}`);
    }
  } catch (error) {
    console.log(`❌ Exception: ${error}`);
  }

  console.log('\n🎉 Demo completed!');
}

// Run the demo
runDemo().catch(console.error);
