const express = require('express');
const router = express.Router();
const { getAccounts, getAccountById, getBalance, lookupAccount } = require('../controllers/accountController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.get('/', protect, requireRole('customer'), getAccounts);
router.get('/lookup/:accountNumber', protect, requireRole('customer'), lookupAccount);
router.get('/:id', protect, requireRole('customer'), getAccountById);
router.get('/:id/balance', protect, requireRole('customer'), getBalance);

module.exports = router;
