const blockchainService = require('../services/blockchainService');
const logger = require('../middleware/logger');

class TransactionsController {
  async getTransactionEvents(req, res, next) {
    try {
      const { fromBlock, toBlock, limit = 100 } = req.query;

      // Validate query parameters
      let fromBlockNum = 0;
      let toBlockNum = 'latest';

      if (fromBlock) {
        fromBlockNum = parseInt(fromBlock);
        if (isNaN(fromBlockNum) || fromBlockNum < 0) {
          return res.status(400).json({
            success: false,
            error: {
              message: 'fromBlock must be a non-negative integer',
              status: 400
            }
          });
        }
      }

      if (toBlock && toBlock !== 'latest') {
        toBlockNum = parseInt(toBlock);
        if (isNaN(toBlockNum) || toBlockNum < 0) {
          return res.status(400).json({
            success: false,
            error: {
              message: 'toBlock must be a non-negative integer or "latest"',
              status: 400
            }
          });
        }
      }

      const limitNum = parseInt(limit);
      if (isNaN(limitNum) || limitNum <= 0 || limitNum > 1000) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'limit must be a positive integer between 1 and 1000',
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

      logger.info(`Fetching transaction events: fromBlock=${fromBlockNum}, toBlock=${toBlockNum}, limit=${limitNum}`);

      // Get transaction events
      const result = await blockchainService.getTransactionEvents(fromBlockNum, toBlockNum);

      // Apply limit
      const limitedEvents = result.events.slice(0, limitNum);

      logger.info(`Transaction events fetched successfully: ${limitedEvents.length} events returned`);

      res.status(200).json({
        success: true,
        message: 'Transaction events retrieved successfully',
        data: {
          events: limitedEvents,
          totalEvents: result.totalEvents,
          returnedEvents: limitedEvents.length,
          fromBlock: fromBlockNum,
          toBlock: toBlockNum,
          limit: limitNum
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get transaction events failed:', error);
      next(error);
    }
  }

  async getTransactionByHash(req, res, next) {
    try {
      const { hash } = req.params;

      if (!hash) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Transaction hash parameter is required',
            status: 400
          }
        });
      }

      // Validate hash format
      if (!/^0x[a-fA-F0-9]{64}$/.test(hash)) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'Invalid transaction hash format',
            status: 400
          }
        });
      }

      logger.info(`Fetching transaction details for hash: ${hash}`);

      // Get transaction details
      const provider = blockchainService.provider;
      const tx = await provider.getTransaction(hash);
      const receipt = await provider.getTransactionReceipt(hash);

      if (!tx) {
        return res.status(404).json({
          success: false,
          error: {
            message: 'Transaction not found',
            status: 404
          }
        });
      }

      // Get block details
      const block = await provider.getBlock(tx.blockNumber);

      const transactionData = {
        hash: tx.hash,
        blockNumber: tx.blockNumber,
        blockHash: tx.blockHash,
        timestamp: block ? block.timestamp : null,
        from: tx.from,
        to: tx.to,
        value: tx.value.toString(),
        gasPrice: tx.gasPrice.toString(),
        gasLimit: tx.gasLimit.toString(),
        nonce: tx.nonce,
        data: tx.data,
        status: receipt ? (receipt.status === 1 ? 'success' : 'failed') : 'pending',
        gasUsed: receipt ? receipt.gasUsed.toString() : null,
        cumulativeGasUsed: receipt ? receipt.cumulativeGasUsed.toString() : null,
        effectiveGasPrice: receipt ? receipt.effectiveGasPrice.toString() : null,
        logs: receipt ? receipt.logs : []
      };

      logger.info(`Transaction details fetched successfully for hash: ${hash}`);

      res.status(200).json({
        success: true,
        message: 'Transaction details retrieved successfully',
        data: transactionData,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get transaction by hash failed:', error);
      next(error);
    }
  }

  async getRecentTransactions(req, res, next) {
    try {
      const { limit = 10 } = req.query;

      const limitNum = parseInt(limit);
      if (isNaN(limitNum) || limitNum <= 0 || limitNum > 100) {
        return res.status(400).json({
          success: false,
          error: {
            message: 'limit must be a positive integer between 1 and 100',
            status: 400
          }
        });
      }

      logger.info(`Fetching recent transactions: limit=${limitNum}`);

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

      // Use blockchain service to get recent transactions
      const result = await blockchainService.getTransactionEvents(0, 'latest');

      // Sort by timestamp (most recent first) and limit
      const sortedEvents = result.events
        .filter(event => event.timestamp) // Filter out events without timestamp
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, limitNum);

      logger.info(`Recent transactions fetched successfully: ${sortedEvents.length} events returned`);

      res.status(200).json({
        success: true,
        message: 'Recent transactions retrieved successfully',
        data: {
          events: sortedEvents,
          totalEvents: result.totalEvents,
          returnedEvents: sortedEvents.length,
          limit: limitNum
        },
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      logger.error('Get recent transactions failed:', error);
      next(error);
    }
  }
}

module.exports = new TransactionsController();
