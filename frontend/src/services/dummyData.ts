import {
  CreditResponse,
  IssueCreditRequest,
  IssueCreditResponse,
  TransactionResponse,
  ContractInfo,
  HealthResponse
} from '../types';

// Mock data for credits
const mockCredits = [
  {
    tokenId: "0x1234567890abcdef1234567890abcdef12345678",
    volume: "1000",
    owner: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
  },
  {
    tokenId: "0xabcdef1234567890abcdef1234567890abcdef12",
    volume: "2500",
    owner: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
  },
  {
    tokenId: "0x567890abcdef1234567890abcdef1234567890ab",
    volume: "750",
    owner: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6"
  }
];

// Mock data for transactions
const mockTransactions = [
  {
    type: "CreditIssued",
    tokenId: "0x1234567890abcdef1234567890abcdef12345678",
    to: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    volume: "1000",
    transactionHash: "0xabc123def456ghi789jkl012mno345pqr678stu901vwx234yz",
    blockNumber: 12345678,
    timestamp: Date.now() - 3600000 // 1 hour ago
  },
  {
    type: "CreditIssued",
    tokenId: "0xabcdef1234567890abcdef1234567890abcdef12",
    to: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    volume: "2500",
    transactionHash: "0xdef456ghi789jkl012mno345pqr678stu901vwx234yzabc123",
    blockNumber: 12345677,
    timestamp: Date.now() - 7200000 // 2 hours ago
  },
  {
    type: "CreditIssued",
    tokenId: "0x567890abcdef1234567890abcdef1234567890ab",
    to: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    volume: "750",
    transactionHash: "0xghi789jkl012mno345pqr678stu901vwx234yzabc123def456",
    blockNumber: 12345676,
    timestamp: Date.now() - 10800000 // 3 hours ago
  },
  {
    type: "CreditTransferred",
    tokenId: "0x1234567890abcdef1234567890abcdef12345678",
    from: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    to: "0x9876543210fedcba9876543210fedcba98765432",
    volume: "500",
    transactionHash: "0xjkl012mno345pqr678stu901vwx234yzabc123def456ghi789",
    blockNumber: 12345675,
    timestamp: Date.now() - 14400000 // 4 hours ago
  },
  {
    type: "CreditBurned",
    tokenId: "0xabcdef1234567890abcdef1234567890abcdef12",
    from: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    volume: "1000",
    transactionHash: "0xmno345pqr678stu901vwx234yzabc123def456ghi789jkl012",
    blockNumber: 12345674,
    timestamp: Date.now() - 18000000 // 5 hours ago
  }
];

// Mock contract info
const mockContractInfo: ContractInfo = {
  success: true,
  message: "Contract information retrieved successfully",
  data: {
    contractAddress: "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    totalSupply: "4250",
    network: "Ethereum",
    chainId: 1,
    mode: "mock"
  },
  timestamp: new Date().toISOString()
};

// Mock health response
const mockHealthResponse: HealthResponse = {
  status: "OK",
  timestamp: new Date().toISOString(),
  service: "Green Hydrogen Credits API"
};

// Simulate API delay
const simulateDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Dummy API functions
export const checkHealth = async (): Promise<HealthResponse> => {
  await simulateDelay();
  return mockHealthResponse;
};

export const issueCredit = async (data: IssueCreditRequest): Promise<IssueCreditResponse> => {
  await simulateDelay(1000);
  
  // Generate a new mock token ID
  const newTokenId = `0x${Math.random().toString(16).substr(2, 40)}`;
  const newTransactionHash = `0x${Math.random().toString(16).substr(2, 64)}`;
  
  // Add to mock transactions
  const newTransaction = {
    type: "CreditIssued",
    tokenId: newTokenId,
    to: data.to,
    volume: data.volume.toString(),
    transactionHash: newTransactionHash,
    blockNumber: Math.floor(Math.random() * 1000000) + 12000000,
    timestamp: Date.now()
  };
  
  mockTransactions.unshift(newTransaction);
  
  // Add to mock credits
  const newCredit = {
    tokenId: newTokenId,
    volume: data.volume.toString(),
    owner: data.to
  };
  
  mockCredits.push(newCredit);
  
  // Update total supply
  mockContractInfo.data.totalSupply = (parseInt(mockContractInfo.data.totalSupply) + data.volume).toString();
  
  return {
    success: true,
    message: "Credits issued successfully",
    data: {
      tokenId: newTokenId,
      recipient: data.to,
      volume: data.volume.toString(),
      transactionHash: newTransactionHash,
      blockNumber: newTransaction.blockNumber,
      gasUsed: "21000"
    },
    timestamp: new Date().toISOString()
  };
};

export const getCreditsForAddress = async (address: string): Promise<CreditResponse> => {
  await simulateDelay();
  
  const addressCredits = mockCredits.filter(credit => credit.owner.toLowerCase() === address.toLowerCase());
  const totalVolume = addressCredits.reduce((sum, credit) => sum + parseFloat(credit.volume), 0);
  
  return {
    success: true,
    message: "Credits retrieved successfully",
    data: {
      address: address,
      balance: totalVolume.toString(),
      credits: addressCredits,
      totalCredits: addressCredits.length
    },
    timestamp: new Date().toISOString()
  };
};

export const getContractInfo = async (): Promise<ContractInfo> => {
  await simulateDelay();
  return mockContractInfo;
};

export const getTransactionEvents = async (
  fromBlock?: number,
  toBlock?: string | number,
  limit?: number
): Promise<TransactionResponse> => {
  await simulateDelay();
  
  let filteredTransactions = [...mockTransactions];
  
  if (fromBlock !== undefined) {
    filteredTransactions = filteredTransactions.filter(tx => tx.blockNumber >= fromBlock);
  }
  
  if (toBlock !== undefined) {
    const toBlockNum = typeof toBlock === 'string' ? parseInt(toBlock) : toBlock;
    filteredTransactions = filteredTransactions.filter(tx => tx.blockNumber <= toBlockNum);
  }
  
  if (limit !== undefined) {
    filteredTransactions = filteredTransactions.slice(0, limit);
  }
  
  return {
    success: true,
    message: "Transaction events retrieved successfully",
    data: {
      events: filteredTransactions,
      totalEvents: mockTransactions.length,
      returnedEvents: filteredTransactions.length,
      fromBlock: fromBlock || 0,
      toBlock: toBlock || 'latest',
      limit: limit || 50
    },
    timestamp: new Date().toISOString()
  };
};

export const getRecentTransactions = async (limit?: number): Promise<TransactionResponse> => {
  await simulateDelay();
  
  const recentLimit = limit || 5;
  const recentTransactions = mockTransactions.slice(0, recentLimit);
  
  return {
    success: true,
    message: "Recent transactions retrieved successfully",
    data: {
      events: recentTransactions,
      totalEvents: mockTransactions.length,
      returnedEvents: recentTransactions.length,
      fromBlock: 0,
      toBlock: 'latest',
      limit: recentLimit
    },
    timestamp: new Date().toISOString()
  };
};
