import axios from 'axios';

const BASE_URL = 'http://localhost:3000';

async function testAPI() {
  console.log('🧪 Testing Green Hydrogen Credits API...\n');

  try {
    // Test 1: Health Check
    console.log('1. Testing Health Check...');
    const healthResponse = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health Check:', healthResponse.data);
    console.log('');

    // Test 2: Get Contract Info
    console.log('2. Testing Contract Info...');
    const contractResponse = await axios.get(`${BASE_URL}/api/credits/info/contract`);
    console.log('✅ Contract Info:', contractResponse.data);
    console.log('');

    // Test 3: Get Transaction Events
    console.log('3. Testing Transaction Events...');
    const eventsResponse = await axios.get(`${BASE_URL}/api/transactions?limit=5`);
    console.log('✅ Transaction Events:', eventsResponse.data);
    console.log('');

    // Test 4: Get Recent Transactions
    console.log('4. Testing Recent Transactions...');
    const recentResponse = await axios.get(`${BASE_URL}/api/transactions/recent?limit=3`);
    console.log('✅ Recent Transactions:', recentResponse.data);
    console.log('');

    console.log('🎉 All tests completed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

// Run tests if this file is executed directly
// Run tests if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  testAPI();
}

export { testAPI };
