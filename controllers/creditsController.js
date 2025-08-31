const blockchainService = require('../services/blockchainService');
const logger = require('../middleware/logger');

class CreditsController {
  async issueCredit(req, res, next) {
    try {
      const { to, volume } = req.body;

      // Validate request body
      if (!to || !volume) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Missing required fields: to and volume are required',
            status: 400
          }
        });
      }

      // Validate volume is a positive number
      if (isNaN(volume) || volume <= 0) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Volume must be a positive number',
            status: 400
          }
        });
      }

      // Check if blockchain service is initialized
      if (!blockchainService.isInitialized) {
        return res.status(503).json({
          success: false,
          error: {
            message: 'Blockchain service not available. Please deploy the smart contract first.',
            status: 503
          }
        });
      }

      logger.info(`Credit issuance request: to=${to}, volume=${volume}`);

      // Mint the credit
      const result = await blockchainService.mintCredit(to, volume);

      logger.info(`Credit issued successfully: tokenId=${result.tokenId}`);

      res.status(201).json({
        success: true,
        message: 'Credit issued successfully',
        data: {
          tokenId: result.tokenId,
          recipient: to,
          volume: result.volume,
          transactionHash: result.transactionHash,
          blockNumber: result.blockNumber,
          gasUsed: result.gasUsed
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Credit issuance failed:', error);
      next(error);
    }
  }

  async getCreditsForAddress(req, res, next) {
    try {
      const { address } = req.params;

      // Validate address parameter
      if (!address) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Address parameter is required',
            status: 400
          }
        });
      }

      // Check if blockchain service is initialized
      if (!blockchainService.isInitialized) {
        return res.status(503).json({
          success: false,
          error: {
            message: 'Blockchain service not available. Please deploy the smart contract first.',
            status: 503
          }
        });
      }

      logger.info(`Fetching credits for address: ${address}`);

      // Get credits for the address
      const result = await blockchainService.getCreditsForAddress(address);

      logger.info(`Credits fetched successfully: ${result.credits.length} credits found`);

      res.status(200).json({
        success: true,
        message: 'Credits retrieved successfully',
        data: {
          address: result.address,
          balance: result.balance,
          credits: result.credits,
          totalCredits: result.credits.length
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get credits failed:', error);
      next(error);
    }
  }

  async getContractInfo(req, res, next) {
    try {
      logger.info('Fetching contract information');

      // Check if blockchain service is initialized
      if (!blockchainService.isInitialized) {
        return res.status(503).json({
          success: false,
          error: {
            message: 'Blockchain service not available. Please deploy the smart contract first.',
            status: 503,
            data: {
              contractAddress: process.env.CONTRACT_ADDRESS,
              status: 'not_deployed'
            }
          }
        });
      }

      const result = await blockchainService.getContractInfo();

      res.status(200).json({
        success: true,
        message: 'Contract information retrieved successfully',
        data: result,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get contract info failed:', error);
      next(error);
    }
  }
}

module.exports = new CreditsController();
