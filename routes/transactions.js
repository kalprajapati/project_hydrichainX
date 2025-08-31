const express = require('express');
const transactionsController = require('../controllers/transactionsController');

const router = express.Router();

/**
 * @route GET /api/transactions
 * @desc Get transaction events (mint/transfer/retire)
 * @access Public
 */
router.get('/', transactionsController.getTransactionEvents);

/**
 * @route GET /api/transactions/recent
 * @desc Get recent transactions
 * @access Public
 */
router.get('/recent', transactionsController.getRecentTransactions);

/**
 * @route GET /api/transactions/:hash
 * @desc Get transaction details by hash
 * @access Public
 */
router.get('/:hash', transactionsController.getTransactionByHash);

module.exports = router;
