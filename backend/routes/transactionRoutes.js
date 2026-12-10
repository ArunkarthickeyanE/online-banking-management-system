const express = require('express');
const router = express.Router();
const {
  transferMoney,
  depositMoney,
  withdrawMoney,
  getTransactions,
  getTransactionById
} = require('../controllers/transactionController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.post('/transfer', protect, requireRole('customer'), transferMoney);
router.post('/deposit', protect, requireRole('customer'), depositMoney);
router.post('/withdraw', protect, requireRole('customer'), withdrawMoney);
router.get('/', protect, requireRole('customer'), getTransactions);
router.get('/:id', protect, requireRole('customer'), getTransactionById);

module.exports = router;
