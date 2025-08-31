const fs = require('fs');
const path = require('path');
const blockchainService = require('../services/blockchainService');
const logger = require('../middleware/logger');

async function initializeApplication() {
  try {
    // Create logs directory if it doesn't exist
    const logsDir = path.join(__dirname, '..', 'logs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
      logger.info('Created logs directory');
    }

    // Initialize blockchain service (don't crash if it fails)
    try {
      await blockchainService.initialize();
      logger.info('Application initialization completed successfully');
    } catch (blockchainError) {
      logger.error('Blockchain service initialization failed:', blockchainError);
      logger.warn('Application will start without blockchain functionality');
      logger.info('Deploy the smart contract to enable full functionality');
    }
    
  } catch (error) {
    logger.error('Application initialization failed:', error);
    process.exit(1);
  }
}

module.exports = { initializeApplication };
