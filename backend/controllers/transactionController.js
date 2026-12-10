const Transaction = require('../models/Transaction');
const BankAccount = require('../models/BankAccount');
const Customer = require('../models/Customer');
const User = require('../models/User');
const Beneficiary = require('../models/Beneficiary');
const TransactionFactory = require('../services/transactionFactory');
const notificationSubject = require('../services/notificationObserver');
const AuditService = require('../services/auditService');

// @desc    Transfer Money
// @route   POST /api/transactions/transfer
exports.transferMoney = async (req, res) => {
  try {
    const { senderAccountNumber, receiverAccountNumber, beneficiaryId, amount, remarks } = req.body;

    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer account not found' });
    }

    let targetReceiverAccount = receiverAccountNumber ? String(receiverAccountNumber).trim() : '';
    let targetReceiverName = '';

    // Validate beneficiary if provided
    if (beneficiaryId) {
      const beneficiary = await Beneficiary.findOne({ _id: beneficiaryId, customerId: customer._id });
      if (!beneficiary) {
        return res.status(400).json({ success: false, message: 'Please select a valid beneficiary.' });
      }
      targetReceiverAccount = beneficiary.accountNumber.trim();
      targetReceiverName = beneficiary.name;
    }

    if (!targetReceiverAccount) {
      return res.status(400).json({ success: false, message: 'Receiver account number is required' });
    }

    // Factory Pattern creates transfer object & validates fields
    const txnPayload = TransactionFactory.createTransaction('TRANSFER', {
      senderAccount: String(senderAccountNumber).trim(),
      receiverAccount: targetReceiverAccount,
      amount,
      remarks
    });

    // Check sender bank account
    const senderAccount = await BankAccount.findOne({
      accountNumber: txnPayload.senderAccount,
      customerId: customer._id
    });

    if (!senderAccount) {
      return res.status(404).json({ success: false, message: 'Sender account not found or does not belong to you' });
    }

    if (senderAccount.status !== 'Active') {
      return res.status(400).json({ success: false, message: `Sender account is ${senderAccount.status.toLowerCase()}` });
    }

    if (!senderAccount.hasSufficientBalance(txnPayload.amount)) {
      return res.status(400).json({ success: false, message: 'Insufficient balance for this transaction.' });
    }

    if (senderAccount.accountNumber === targetReceiverAccount) {
      return res.status(400).json({ success: false, message: 'Cannot transfer money to the same account.' });
    }

    // Find receiver bank account
    const receiverAccount = await BankAccount.findOne({ accountNumber: targetReceiverAccount });

    // If receiver account is not in database and no external beneficiary specified
    if (!receiverAccount && (!beneficiaryId || !targetReceiverName)) {
      return res.status(404).json({
        success: false,
        message: `Receiver account ${targetReceiverAccount} does not exist in Mahee Bank. Please verify the account number.`
      });
    }

    // If receiver account exists in Mahee Bank
    if (receiverAccount) {
      if (receiverAccount.status !== 'Active') {
        return res.status(400).json({
          success: false,
          message: `Receiver account is ${receiverAccount.status.toLowerCase()} and cannot receive transfers.`
        });
      }

      // Fetch receiver customer & user name
      const receiverCustomer = await Customer.findById(receiverAccount.customerId).populate('userId', 'name email');
      if (receiverCustomer && receiverCustomer.userId) {
        targetReceiverName = receiverCustomer.userId.name;
      }
    }

    // Debit sender account
    senderAccount.balance -= txnPayload.amount;
    await senderAccount.save();

    // Credit receiver account if found in bank
    if (receiverAccount) {
      receiverAccount.balance += txnPayload.amount;
      await receiverAccount.save();

      // Notify receiver
      await notificationSubject.notify({
        customerId: receiverAccount.customerId,
        title: 'Money Received',
        message: `₹${txnPayload.amount.toLocaleString('en-IN')} credited from ${req.user.name} (A/C ${senderAccount.accountNumber}). Remarks: ${txnPayload.remarks || 'None'}`,
        type: 'TRANSACTION'
      });
    }

    // Save transaction record with both parties' names
    const savedTxn = await Transaction.create({
      transactionId: txnPayload.transactionId,
      senderAccount: txnPayload.senderAccount,
      receiverAccount: txnPayload.receiverAccount,
      senderName: req.user.name,
      receiverName: targetReceiverName || 'Beneficiary',
      transactionType: 'TRANSFER',
      amount: txnPayload.amount,
      remarks: txnPayload.remarks,
      status: 'SUCCESS',
      transactionDate: txnPayload.transactionDate
    });

    // Observer Pattern: Emit notification to sender
    await notificationSubject.notify({
      customerId: customer._id,
      title: 'Money Transfer Successful',
      message: `Your transfer of ₹${txnPayload.amount.toLocaleString('en-IN')} to ${targetReceiverName || targetReceiverAccount} (A/C ${targetReceiverAccount}) was successful.`,
      type: 'TRANSACTION'
    });

    await AuditService.log(
      req.user._id,
      'MONEY_TRANSFER',
      `Transferred ₹${txnPayload.amount} from ${senderAccount.accountNumber} to ${targetReceiverAccount} (${targetReceiverName || 'N/A'})`
    );

    res.json({
      success: true,
      message: 'Transfer completed successfully.',
      transaction: savedTxn
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Deposit Money
// @route   POST /api/transactions/deposit
exports.depositMoney = async (req, res) => {
  try {
    const { accountNumber, amount, remarks } = req.body;

    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }

    const bankAccount = await BankAccount.findOne({
      accountNumber: String(accountNumber).trim(),
      customerId: customer._id
    });

    if (!bankAccount) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    if (bankAccount.status !== 'Active') {
      return res.status(400).json({ success: false, message: `Account is ${bankAccount.status.toLowerCase()}` });
    }

    const txnPayload = TransactionFactory.createTransaction('DEPOSIT', { accountNumber, amount, remarks });

    bankAccount.balance += txnPayload.amount;
    await bankAccount.save();

    const savedTxn = await Transaction.create({
      transactionId: txnPayload.transactionId,
      senderAccount: txnPayload.senderAccount,
      receiverAccount: txnPayload.receiverAccount,
      senderName: 'Self Cash Deposit',
      receiverName: req.user.name,
      transactionType: 'DEPOSIT',
      amount: txnPayload.amount,
      remarks: txnPayload.remarks,
      status: 'SUCCESS',
      transactionDate: txnPayload.transactionDate
    });

    await notificationSubject.notify({
      customerId: customer._id,
      title: 'Deposit Successful',
      message: `Successfully deposited ₹${txnPayload.amount.toLocaleString('en-IN')} to account ${bankAccount.accountNumber}.`,
      type: 'TRANSACTION'
    });

    await AuditService.log(req.user._id, 'DEPOSIT', `Deposited ₹${txnPayload.amount} into ${bankAccount.accountNumber}`);

    res.json({
      success: true,
      message: 'Deposit completed successfully.',
      transaction: savedTxn
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Withdraw Money
// @route   POST /api/transactions/withdraw
exports.withdrawMoney = async (req, res) => {
  try {
    const { accountNumber, amount, remarks } = req.body;

    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }

    const bankAccount = await BankAccount.findOne({
      accountNumber: String(accountNumber).trim(),
      customerId: customer._id
    });

    if (!bankAccount) {
      return res.status(404).json({ success: false, message: 'Account not found' });
    }

    if (bankAccount.status !== 'Active') {
      return res.status(400).json({ success: false, message: `Account is ${bankAccount.status.toLowerCase()}` });
    }

    const txnPayload = TransactionFactory.createTransaction('WITHDRAWAL', { accountNumber, amount, remarks });

    if (!bankAccount.hasSufficientBalance(txnPayload.amount)) {
      return res.status(400).json({ success: false, message: 'Insufficient balance for this transaction.' });
    }

    bankAccount.balance -= txnPayload.amount;
    await bankAccount.save();

    const savedTxn = await Transaction.create({
      transactionId: txnPayload.transactionId,
      senderAccount: txnPayload.senderAccount,
      receiverAccount: txnPayload.receiverAccount,
      senderName: req.user.name,
      receiverName: 'ATM / Cash Counter',
      transactionType: 'WITHDRAWAL',
      amount: txnPayload.amount,
      remarks: txnPayload.remarks,
      status: 'SUCCESS',
      transactionDate: txnPayload.transactionDate
    });

    await notificationSubject.notify({
      customerId: customer._id,
      title: 'Withdrawal Successful',
      message: `Withdrew ₹${txnPayload.amount.toLocaleString('en-IN')} from account ${bankAccount.accountNumber}.`,
      type: 'TRANSACTION'
    });

    await AuditService.log(req.user._id, 'WITHDRAWAL', `Withdrew ₹${txnPayload.amount} from ${bankAccount.accountNumber}`);

    res.json({
      success: true,
      message: 'Withdrawal completed successfully.',
      transaction: savedTxn
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get Transaction History for Customer
// @route   GET /api/transactions
exports.getTransactions = async (req, res) => {
  try {
    const customer = await Customer.findOne({ userId: req.user._id });
    if (!customer) {
      return res.status(404).json({ success: false, message: 'Customer record not found' });
    }

    // Get all accounts owned by this customer
    const userBankAccounts = await BankAccount.find({ customerId: customer._id });
    const accountNumbers = Array.from(new Set([
      ...(customer.accountNumbers || []),
      ...userBankAccounts.map((a) => a.accountNumber)
    ]));

    const { search, type, status, startDate, endDate } = req.query;

    let query = {
      $or: [{ senderAccount: { $in: accountNumbers } }, { receiverAccount: { $in: accountNumbers } }]
    };

    if (type && type !== 'ALL') {
      query.transactionType = type.toUpperCase();
    }

    if (status && status !== 'ALL') {
      query.status = status.toUpperCase();
    }

    if (search) {
      query.$and = [
        {
          $or: [
            { transactionId: { $regex: search, $options: 'i' } },
            { senderAccount: { $regex: search, $options: 'i' } },
            { receiverAccount: { $regex: search, $options: 'i' } },
            { senderName: { $regex: search, $options: 'i' } },
            { receiverName: { $regex: search, $options: 'i' } },
            { remarks: { $regex: search, $options: 'i' } }
          ]
        }
      ];
    }

    if (startDate || endDate) {
      query.transactionDate = {};
      if (startDate) query.transactionDate.$gte = new Date(startDate);
      if (endDate) query.transactionDate.$lte = new Date(endDate);
    }

    const rawTransactions = await Transaction.find(query).sort({ transactionDate: -1 });

    // Enrich transactions with credit/debit perspective relative to the logged-in customer
    const transactions = rawTransactions.map((t) => {
      const obj = t.toObject();
      const isReceiver = accountNumbers.includes(obj.receiverAccount);
      const isSender = accountNumbers.includes(obj.senderAccount);

      let isCredit = false;
      let displayType = obj.transactionType;

      if (obj.transactionType === 'DEPOSIT') {
        isCredit = true;
        displayType = 'Deposit';
      } else if (obj.transactionType === 'WITHDRAWAL') {
        isCredit = false;
        displayType = 'Withdrawal';
      } else if (obj.transactionType === 'TRANSFER') {
        if (isReceiver && !isSender) {
          isCredit = true;
          displayType = 'Transfer Received';
        } else if (isSender && !isReceiver) {
          isCredit = false;
          displayType = 'Transfer Sent';
        } else {
          isCredit = false;
          displayType = 'Self Transfer';
        }
      }

      return {
        ...obj,
        isCredit,
        displayType,
        isReceiver,
        isSender
      };
    });

    res.json({ success: true, count: transactions.length, transactions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get Transaction by ID
// @route   GET /api/transactions/:id
exports.getTransactionById = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      $or: [{ _id: req.params.id }, { transactionId: req.params.id }]
    });

    if (!transaction) {
      return res.status(404).json({ success: false, message: 'Transaction record not found' });
    }

    res.json({ success: true, transaction });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
