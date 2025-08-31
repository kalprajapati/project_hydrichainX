const { ethers } = require('ethers');
const logger = require('../middleware/logger');

// Contract ABI - extracted from the compiled contract
const CONTRACT_ABI = [
  "function mintCredit(address to, uint256 volume) external returns (uint256 tokenId)",
  "function getTokenVolume(uint256 tokenId) external view returns (uint256)",
  "function totalSupply() external view returns (uint256)",
  "function tokenURI(uint256 tokenId) external view returns (string memory)",
  "function ownerOf(uint256 tokenId) external view returns (address)",
  "function balanceOf(address owner) external view returns (uint256)",
  "function tokenOfOwnerByIndex(address owner, uint256 index) external view returns (uint256)",
  "function transferFrom(address from, address to, uint256 tokenId) external",
  "function approve(address to, uint256 tokenId) external",
  "function getApproved(uint256 tokenId) external view returns (address)",
  "function isApprovedForAll(address owner, address operator) external view returns (bool)",
  "function setApprovalForAll(address operator, bool approved) external",
  "function supportsInterface(bytes4 interfaceId) external view returns (bool)",
  "function hasRole(bytes32 role, address account) external view returns (bool)",
  "function getRoleAdmin(bytes32 role) external view returns (bytes32)",
  "function grantRole(bytes32 role, address account) external",
  "function revokeRole(bytes32 role, address account) external",
  "function renounceRole(bytes32 role, address account) external",
  "event CreditMinted(address indexed to, uint256 indexed tokenId, uint256 volume)",
  "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId)",
  "event Approval(address indexed owner, address indexed approved, uint256 indexed tokenId)",
  "event ApprovalForAll(address indexed owner, address indexed operator, bool approved)"
];

class BlockchainService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.contract = null;
    this.isInitialized = false;
    this.mockMode = false;
    this.mockData = {
      totalSupply: 0,
      credits: [],
      transactions: []
    };
  }

  async initialize() {
    try {
      // Try to connect to real blockchain
      this.provider = new ethers.JsonRpcProvider(process.env.RPC_URL);
      
      // Test connection
      await this.provider.getNetwork();
      
      // Initialize signer
      this.signer = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);
      
      // Initialize contract
      this.contract = new ethers.Contract(
        process.env.CONTRACT_ADDRESS,
        CONTRACT_ABI,
        this.signer
      );

      // Verify connection
      const network = await this.provider.getNetwork();
      logger.info(`Connected to network: ${network.name} (chainId: ${network.chainId})`);
      
      // Try to verify contract, but don't fail if it's not deployed
      try {
        const totalSupply = await this.contract.totalSupply();
        logger.info(`Contract verified. Total supply: ${totalSupply.toString()}`);
        this.isInitialized = true;
        this.mockMode = false;
        logger.info('Blockchain service initialized successfully');
      } catch (contractError) {
        logger.warn(`Contract not found or not deployed at ${process.env.CONTRACT_ADDRESS}`);
        logger.warn('Switching to mock mode for testing');
        this.isInitialized = true;
        this.mockMode = true;
        logger.info('Blockchain service initialized in mock mode');
      }
      
    } catch (error) {
      logger.warn('Failed to connect to blockchain, switching to mock mode');
      this.isInitialized = true;
      this.mockMode = true;
      logger.info('Blockchain service initialized in mock mode for testing');
    }
  }

  async mintCredit(to, volume) {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized');
    }

    if (this.mockMode) {
      return this.mockMintCredit(to, volume);
    }

    try {
      logger.info(`Minting credit: to=${to}, volume=${volume}`);
      
      // Validate inputs
      if (!ethers.isAddress(to)) {
        throw new Error('Invalid recipient address');
      }
      
      if (!volume || volume <= 0) {
        throw new Error('Volume must be greater than 0');
      }

      // Convert volume to BigInt
      const volumeBigInt = ethers.parseUnits(volume.toString(), 0);
      
      // Estimate gas
      const gasEstimate = await this.contract.mintCredit.estimateGas(to, volumeBigInt);
      logger.info(`Gas estimate: ${gasEstimate.toString()}`);

      // Execute transaction
      const tx = await this.contract.mintCredit(to, volumeBigInt, {
        gasLimit: gasEstimate.mul(120).div(100) // Add 20% buffer
      });

      logger.info(`Transaction sent: ${tx.hash}`);
      
      // Wait for confirmation
      const receipt = await tx.wait();
      logger.info(`Transaction confirmed in block ${receipt.blockNumber}`);

      // Parse events to get token ID
      const mintEvent = receipt.logs.find(log => {
        try {
          const parsed = this.contract.interface.parseLog(log);
          return parsed.name === 'CreditMinted';
        } catch {
          return false;
        }
      });

      if (!mintEvent) {
        throw new Error('CreditMinted event not found in transaction receipt');
      }

      const parsedEvent = this.contract.interface.parseLog(mintEvent);
      const tokenId = parsedEvent.args[1]; // tokenId is the second argument

      return {
        success: true,
        tokenId: tokenId.toString(),
        transactionHash: tx.hash,
        blockNumber: receipt.blockNumber,
        gasUsed: receipt.gasUsed.toString(),
        volume: volume
      };

    } catch (error) {
      logger.error('Mint credit failed:', error);
      throw error;
    }
  }

  async mockMintCredit(to, volume) {
    logger.info(`Mock minting credit: to=${to}, volume=${volume}`);
    
    // Validate inputs
    if (!ethers.isAddress(to)) {
      throw new Error('Invalid recipient address');
    }
    
    if (!volume || volume <= 0) {
      throw new Error('Volume must be greater than 0');
    }

    // Generate mock token ID
    const tokenId = this.mockData.totalSupply + 1;
    
    // Create mock credit
    const credit = {
      tokenId: tokenId.toString(),
      owner: to,
      volume: volume.toString(),
      mintedAt: new Date().toISOString()
    };

    // Add to mock data
    this.mockData.credits.push(credit);
    this.mockData.totalSupply = tokenId;

    // Create mock transaction
    const mockTx = {
      type: 'CreditMinted',
      tokenId: tokenId.toString(),
      to: to,
      volume: volume.toString(),
      transactionHash: `0x${Math.random().toString(16).substr(2, 64)}`,
      blockNumber: Math.floor(Math.random() * 10000) + 1,
      timestamp: Math.floor(Date.now() / 1000)
    };

    this.mockData.transactions.push(mockTx);

    logger.info(`Mock credit minted successfully: tokenId=${tokenId}`);

    return {
      success: true,
      tokenId: tokenId.toString(),
      transactionHash: mockTx.transactionHash,
      blockNumber: mockTx.blockNumber,
      gasUsed: '21000',
      volume: volume
    };
  }

  async getCreditsForAddress(address) {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized');
    }

    if (this.mockMode) {
      return this.mockGetCreditsForAddress(address);
    }

    try {
      logger.info(`Fetching credits for address: ${address}`);
      
      if (!ethers.isAddress(address)) {
        throw new Error('Invalid address');
      }

      const balance = await this.contract.balanceOf(address);
      const credits = [];

      // Get all tokens owned by the address
      for (let i = 0; i < balance; i++) {
        try {
          const tokenId = await this.contract.tokenOfOwnerByIndex(address, i);
          const volume = await this.contract.getTokenVolume(tokenId);
          
          credits.push({
            tokenId: tokenId.toString(),
            volume: volume.toString(),
            owner: address
          });
        } catch (error) {
          logger.warn(`Failed to fetch token at index ${i}:`, error);
        }
      }

      return {
        success: true,
        address: address,
        balance: balance.toString(),
        credits: credits
      };

    } catch (error) {
      logger.error('Get credits failed:', error);
      throw error;
    }
  }

  async mockGetCreditsForAddress(address) {
    logger.info(`Mock fetching credits for address: ${address}`);
    
    if (!ethers.isAddress(address)) {
      throw new Error('Invalid address');
    }

    const credits = this.mockData.credits.filter(credit => credit.owner.toLowerCase() === address.toLowerCase());

    return {
      success: true,
      address: address,
      balance: credits.length.toString(),
      credits: credits
    };
  }

  async getTransactionEvents(fromBlock = 0, toBlock = 'latest') {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized');
    }

    if (this.mockMode) {
      return this.mockGetTransactionEvents(fromBlock, toBlock);
    }

    try {
      logger.info(`Fetching events from block ${fromBlock} to ${toBlock}`);

      // Get CreditMinted events
      const mintEvents = await this.contract.queryFilter(
        this.contract.filters.CreditMinted(),
        fromBlock,
        toBlock
      );

      // Get Transfer events
      const transferEvents = await this.contract.queryFilter(
        this.contract.filters.Transfer(),
        fromBlock,
        toBlock
      );

      const events = [];

      // Process mint events
      for (const event of mintEvents) {
        const parsed = this.contract.interface.parseLog(event);
        events.push({
          type: 'CreditMinted',
          tokenId: parsed.args[1].toString(),
          to: parsed.args[0],
          volume: parsed.args[2].toString(),
          transactionHash: event.transactionHash,
          blockNumber: event.blockNumber,
          timestamp: await this.getBlockTimestamp(event.blockNumber)
        });
      }

      // Process transfer events
      for (const event of transferEvents) {
        const parsed = this.contract.interface.parseLog(event);
        events.push({
          type: 'Transfer',
          tokenId: parsed.args[2].toString(),
          from: parsed.args[0],
          to: parsed.args[1],
          transactionHash: event.transactionHash,
          blockNumber: event.blockNumber,
          timestamp: await this.getBlockTimestamp(event.blockNumber)
        });
      }

      // Sort by block number and timestamp
      events.sort((a, b) => {
        if (a.blockNumber !== b.blockNumber) {
          return a.blockNumber - b.blockNumber;
        }
        return a.timestamp - b.timestamp;
      });

      return {
        success: true,
        events: events,
        totalEvents: events.length
      };

    } catch (error) {
      logger.error('Get transaction events failed:', error);
      throw error;
    }
  }

  async mockGetTransactionEvents(fromBlock = 0, toBlock = 'latest') {
    logger.info(`Mock fetching events from block ${fromBlock} to ${toBlock}`);

    const events = this.mockData.transactions.filter(tx => {
      if (typeof toBlock === 'number') {
        return tx.blockNumber >= fromBlock && tx.blockNumber <= toBlock;
      }
      return tx.blockNumber >= fromBlock;
    });

    return {
      success: true,
      events: events,
      totalEvents: events.length
    };
  }

  async mockGetRecentTransactions(fromBlock = 0, toBlock = 'latest') {
    logger.info(`Mock fetching recent events from block ${fromBlock} to ${toBlock}`);

    const events = this.mockData.transactions.filter(tx => {
      if (typeof toBlock === 'number') {
        return tx.blockNumber >= fromBlock && tx.blockNumber <= toBlock;
      }
      return tx.blockNumber >= fromBlock;
    });

    // Sort by timestamp (most recent first)
    events.sort((a, b) => b.timestamp - a.timestamp);

    return {
      success: true,
      events: events,
      totalEvents: events.length
    };
  }

  async getBlockTimestamp(blockNumber) {
    try {
      const block = await this.provider.getBlock(blockNumber);
      return block.timestamp;
    } catch (error) {
      logger.warn(`Failed to get timestamp for block ${blockNumber}:`, error);
      return null;
    }
  }

  async getContractInfo() {
    if (!this.isInitialized) {
      throw new Error('Blockchain service not initialized');
    }

    if (this.mockMode) {
      return this.mockGetContractInfo();
    }

    try {
      const totalSupply = await this.contract.totalSupply();
      const network = await this.provider.getNetwork();
      
      return {
        success: true,
        contractAddress: process.env.CONTRACT_ADDRESS,
        totalSupply: totalSupply.toString(),
        network: network.name,
        chainId: network.chainId
      };
    } catch (error) {
      logger.error('Get contract info failed:', error);
      throw error;
    }
  }

  async mockGetContractInfo() {
    return {
      success: true,
      contractAddress: process.env.CONTRACT_ADDRESS || '0x0000000000000000000000000000000000000000',
      totalSupply: this.mockData.totalSupply.toString(),
      network: 'mock',
      chainId: 1337,
      mode: 'mock'
    };
  }
}

// Create singleton instance
const blockchainService = new BlockchainService();

module.exports = blockchainService;
