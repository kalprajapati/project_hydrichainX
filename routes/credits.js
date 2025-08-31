const express = require('express');
const creditsController = require('../controllers/creditsController');

const router = express.Router();

/**
 * @route POST /api/credits/issue
 * @desc Issue new green hydrogen credits
 * @access Public (in production, should be protected)
 */
router.post('/issue', creditsController.issueCredit);

/**
 * @route GET /api/credits/:address
 * @desc Get all credits for a specific address
 * @access Public
 */
router.get('/:address', creditsController.getCreditsForAddress);

/**
 * @route GET /api/credits/info/contract
 * @desc Get contract information
 * @access Public
 */
router.get('/info/contract', creditsController.getContractInfo);

module.exports = router;
