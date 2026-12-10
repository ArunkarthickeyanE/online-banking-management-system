const express = require('express');
const router = express.Router();
const {
  getAllCustomers,
  blockCustomer,
  unblockCustomer,
  getAllAccounts,
  blockAccount,
  unblockAccount,
  getAllTransactions,
  getReports,
  getAuditLogs
} = require('../controllers/adminController');
const { protect } = require('../middleware/auth');
const { requireRole } = require('../middleware/role');

router.use(protect, requireRole('admin', 'manager'));

router.get('/customers', getAllCustomers);
router.put('/customers/:id/block', blockCustomer);
router.put('/customers/:id/unblock', unblockCustomer);

router.get('/accounts', getAllAccounts);
router.put('/accounts/:id/block', blockAccount);
router.put('/accounts/:id/unblock', unblockAccount);

router.get('/transactions', getAllTransactions);
router.get('/reports', getReports);
router.get('/audit-logs', getAuditLogs);

module.exports = router;
