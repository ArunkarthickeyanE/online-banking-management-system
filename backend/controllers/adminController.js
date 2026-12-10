const User = require('../models/User');
const Customer = require('../models/Customer');
const BankAccount = require('../models/BankAccount');
const Transaction = require('../models/Transaction');
const AuditLog = require('../models/AuditLog');
const AuditService = require('../services/auditService');
const notificationSubject = require('../services/notificationObserver');

// @desc    Get All Customers
// @route   GET /api/admin/customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find().populate('userId', 'name email phone address role createdAt');
    res.json({ success: true, count: customers.length, customers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Block Customer Account
// @route   PUT /api/admin/customers/:id/block
exports.blockCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }

    customer.status = 'Blocked';
    await customer.save();

    // Also block all customer bank accounts
    await BankAccount.updateMany({ customerId: customer._id }, { status: 'Blocked' });

    await notificationSubject.notify({
      customerId: customer._id,
      title: 'Account Restricted',
      message: 'Your online banking access has been blocked by Administrator for security verification.',
      type: 'SECURITY'
    });

    await AuditService.log(req.user._id, 'ADMIN_BLOCK_CUSTOMER', `Blocked customer ${customer.customerId}`);

    res.json({ success: true, message: `Customer ${customer.customerId} and associated bank accounts blocked.`, customer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Unblock Customer Account
// @route   PUT /api/admin/customers/:id/unblock
exports.unblockCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer not found' });
    }

    customer.status = 'Active';
    await customer.save();

    // Restore bank accounts to Active
    await BankAccount.updateMany({ customerId: customer._id }, { status: 'Active' });

    await notificationSubject.notify({
      customerId: customer._id,
      title: 'Account Unblocked',
      message: 'Your online banking access has been restored to Active.',
      type: 'SECURITY'
    });

    await AuditService.log(req.user._id, 'ADMIN_UNBLOCK_CUSTOMER', `Unblocked customer ${customer.customerId}`);

    res.json({ success: true, message: `Customer ${customer.customerId} unblocked successfully.`, customer });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get All Bank Accounts
// @route   GET /api/admin/accounts
exports.getAllAccounts = async (req, res) => {
  try {
    const accounts = await BankAccount.find().populate({
      path: 'customerId',
      populate: { path: 'userId', select: 'name email' }
    });
    res.json({ success: true, count: accounts.length, accounts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Block Specific Bank Account
// @route   PUT /api/admin/accounts/:id/block
exports.blockAccount = async (req, res) => {
  try {
    const account = await BankAccount.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ success: false, message: 'Bank Account not found' });
    }

    account.status = 'Blocked';
    await account.save();

    await AuditService.log(req.user._id, 'ADMIN_BLOCK_ACCOUNT', `Blocked bank account ${account.accountNumber}`);

    res.json({ success: true, message: `Account ${account.accountNumber} blocked successfully.`, account });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Unblock Specific Bank Account
// @route   PUT /api/admin/accounts/:id/unblock
exports.unblockAccount = async (req, res) => {
  try {
    const account = await BankAccount.findById(req.params.id);
    if (!account) {
      return res.status(404).json({ success: false, message: 'Bank Account not found' });
    }

    account.status = 'Active';
    await account.save();

    await AuditService.log(req.user._id, 'ADMIN_UNBLOCK_ACCOUNT', `Unblocked bank account ${account.accountNumber}`);

    res.json({ success: true, message: `Account ${account.accountNumber} unblocked successfully.`, account });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Monitor All Transactions Across System
// @route   GET /api/admin/transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const { type, status, search } = req.query;
    let query = {};

    if (type && type !== 'ALL') query.transactionType = type.toUpperCase();
    if (status && status !== 'ALL') query.status = status.toUpperCase();
    if (search) {
      query.$or = [
        { transactionId: { $regex: search, $options: 'i' } },
        { senderAccount: { $regex: search, $options: 'i' } },
        { receiverAccount: { $regex: search, $options: 'i' } }
      ];
    }

    const transactions = await Transaction.find(query).sort({ transactionDate: -1 });
    res.json({ success: true, count: transactions.length, transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Generate System Analytics & Summary Reports
// @route   GET /api/admin/reports
exports.getReports = async (req, res) => {
  try {
    const totalCustomers = await Customer.countDocuments();
    const activeCustomers = await Customer.countDocuments({ status: 'Active' });
    const blockedCustomers = await Customer.countDocuments({ status: 'Blocked' });

    const totalAccounts = await BankAccount.countDocuments();
    const activeAccounts = await BankAccount.countDocuments({ status: 'Active' });
    const blockedAccounts = await BankAccount.countDocuments({ status: 'Blocked' });

    const totalTransactions = await Transaction.countDocuments();
    const totalVolumeResult = await Transaction.aggregate([
      { $match: { status: 'SUCCESS' } },
      { $group: { _id: null, totalAmount: { $sum: '$amount' } } }
    ]);

    const totalVolume = totalVolumeResult.length > 0 ? totalVolumeResult[0].totalAmount : 0;

    res.json({
      success: true,
      reportGeneratedDate: new Date(),
      summary: {
        customers: { total: totalCustomers, active: activeCustomers, blocked: blockedCustomers },
        accounts: { total: totalAccounts, active: activeAccounts, blocked: blockedAccounts },
        transactions: { total: totalTransactions, totalVolumeINR: totalVolume }
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    View System Audit Logs
// @route   GET /api/admin/audit-logs
exports.getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find().populate('userId', 'name email role').sort({ timestamp: -1 });
    res.json({ success: true, count: logs.length, logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
