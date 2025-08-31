// Import dummy data functions instead of making HTTP requests
import {
  CreditResponse,
  IssueCreditRequest,
  IssueCreditResponse,
  TransactionResponse,
  ContractInfo,
  HealthResponse
} from '../types';

// Import dummy data functions
import {
  checkHealth as dummyCheckHealth,
  issueCredit as dummyIssueCredit,
  getCreditsForAddress as dummyGetCreditsForAddress,
  getContractInfo as dummyGetContractInfo,
  getTransactionEvents as dummyGetTransactionEvents,
  getRecentTransactions as dummyGetRecentTransactions
} from './dummyData';

// Health check
export const checkHealth = async (): Promise<HealthResponse> => {
  return dummyCheckHealth();
};

// Credits API
export const issueCredit = async (data: IssueCreditRequest): Promise<IssueCreditResponse> => {
  return dummyIssueCredit(data);
};

export const getCreditsForAddress = async (address: string): Promise<CreditResponse> => {
  return dummyGetCreditsForAddress(address);
};

export const getContractInfo = async (): Promise<ContractInfo> => {
  return dummyGetContractInfo();
};

// Transactions API
export const getTransactionEvents = async (
  fromBlock?: number,
  toBlock?: string | number,
  limit?: number
): Promise<TransactionResponse> => {
  return dummyGetTransactionEvents(fromBlock, toBlock, limit);
};

export const getRecentTransactions = async (limit?: number): Promise<TransactionResponse> => {
  return dummyGetRecentTransactions(limit);
};

// Keep the default export for compatibility
const api = {
  get: () => Promise.resolve({ data: {} }),
  post: () => Promise.resolve({ data: {} })
};

export default api;
