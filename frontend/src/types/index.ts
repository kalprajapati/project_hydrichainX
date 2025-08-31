export interface Credit {
  tokenId: string;
  volume: string;
  owner: string;
}

export interface CreditResponse {
  success: boolean;
  message: string;
  data: {
    address: string;
    balance: string;
    credits: Credit[];
    totalCredits: number;
  };
  timestamp: string;
}

export interface IssueCreditRequest {
  to: string;
  volume: number;
}

export interface IssueCreditResponse {
  success: boolean;
  message: string;
  data: {
    tokenId: string;
    recipient: string;
    volume: string;
    transactionHash: string;
    blockNumber: number;
    gasUsed: string;
  };
  timestamp: string;
}

export interface TransactionEvent {
  type: string;
  tokenId?: string;
  to?: string;
  from?: string;
  volume?: string;
  transactionHash: string;
  blockNumber: number;
  timestamp: number;
}

export interface TransactionResponse {
  success: boolean;
  message: string;
  data: {
    events: TransactionEvent[];
    totalEvents: number;
    returnedEvents: number;
    fromBlock: number;
    toBlock: string | number;
    limit: number;
  };
  timestamp: string;
}

export interface ContractInfo {
  success: boolean;
  message: string;
  data: {
    contractAddress: string;
    totalSupply: string;
    network: string;
    chainId: number;
    mode?: string;
  };
  timestamp: string;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  service: string;
}
