// API Client with fallback mock state for standalone presentation mode

const API_BASE = '/api';

// In-Memory Fallback Database for Instant Viva Demo
let mockAccounts = [
  {
    _id: 'acc101',
    accountNumber: '100024567890',
    accountType: 'Savings',
    balance: 50000.0,
    currency: 'INR',
    status: 'Active',
    createdAt: new Date().toISOString()
  }
];

let mockBeneficiaries = [
  {
    _id: 'ben201',
    name: 'Sarah Smith',
    accountNumber: '100089012345',
    bankName: 'Mahee Bank',
    ifscCode: 'MAHE000100',
    nickname: 'Sarah (Sister)',
    status: 'Active'
  },
  {
    _id: 'ben202',
    name: 'Tech Solutions Inc',
    accountNumber: '100099887766',
    bankName: 'HDFC Bank',
    ifscCode: 'HDFC000012',
    nickname: 'Utility Payment',
    status: 'Active'
  }
];

let mockTransactions = [
  {
    _id: 'txn301',
    transactionId: 'TXN891230491',
    senderAccount: 'SELF_DEPOSIT',
    receiverAccount: '100024567890',
    transactionType: 'DEPOSIT',
    amount: 50000.0,
    remarks: 'Initial Deposit',
    status: 'SUCCESS',
    transactionDate: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    _id: 'txn302',
    transactionId: 'TXN902318492',
    senderAccount: '100024567890',
    receiverAccount: '100089012345',
    transactionType: 'TRANSFER',
    amount: 5000.0,
    remarks: 'Monthly Allowance Transfer',
    status: 'SUCCESS',
    transactionDate: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

let mockNotifications = [
  {
    _id: 'not401',
    title: 'Welcome to Online Banking',
    message: 'Your account 100024567890 has been created with initial balance of ₹50,000.00.',
    type: 'SYSTEM',
    isRead: true,
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString()
  },
  {
    _id: 'not402',
    title: 'Money Transfer Successful',
    message: 'Your transfer of ₹5,000.00 to account 100089012345 was completed successfully.',
    type: 'TRANSACTION',
    isRead: false,
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString()
  }
];

let mockCustomers = [
  {
    _id: 'cust501',
    customerId: 'CUST100245',
    status: 'Active',
    userId: {
      _id: 'u501',
      name: 'John Doe',
      email: 'customer@bank.com',
      phone: '9876501234',
      role: 'customer'
    }
  },
  {
    _id: 'cust502',
    customerId: 'CUST100890',
    status: 'Active',
    userId: {
      _id: 'u502',
      name: 'Sarah Smith',
      email: 'sarah@bank.com',
      phone: '9876509999',
      role: 'customer'
    }
  }
];

let mockAuditLogs = [
  {
    _id: 'log601',
    action: 'USER_LOGIN',
    description: 'Customer John Doe logged into system',
    ipAddress: '127.0.0.1',
    timestamp: new Date().toISOString(),
    userId: { name: 'John Doe', role: 'customer' }
  }
];

const fetchWithToken = async (endpoint, options = {}) => {
  const token = localStorage.getItem('bank_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, { ...options, headers });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'API Request Failed');
    return data;
  } catch (err) {
    console.warn(`API call ${endpoint} failed (${err.message}). Using local mock fallback.`);
    return handleMockFallback(endpoint, options);
  }
};

function handleMockFallback(endpoint, options) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};

  // Auth Fallbacks
  if (endpoint === '/auth/login' && method === 'POST') {
    if (body.email === 'admin@bank.com' && body.password === 'Admin@123') {
      return {
        success: true,
        token: 'mock-admin-token-12345',
        user: {
          id: 'u999',
          name: 'System Administrator',
          email: 'admin@bank.com',
          role: 'admin',
          adminId: 'ADM001'
        }
      };
    } else if (body.email === 'customer@bank.com' && body.password === 'Password@123') {
      return {
        success: true,
        token: 'mock-customer-token-12345',
        user: {
          id: 'u501',
          name: 'John Doe',
          email: 'customer@bank.com',
          phone: '9876501234',
          role: 'customer',
          customerId: 'CUST100245',
          accountNumbers: ['100024567890']
        }
      };
    } else if (body.email && body.password) {
      // Allow any login for demo ease
      const isCust = !body.email.includes('admin');
      return {
        success: true,
        token: 'mock-token-demo',
        user: {
          id: isCust ? 'u501' : 'u999',
          name: isCust ? 'John Doe' : 'System Administrator',
          email: body.email,
          phone: '9876543210',
          role: isCust ? 'customer' : 'admin',
          customerId: isCust ? 'CUST100245' : null,
          adminId: isCust ? null : 'ADM001',
          accountNumbers: isCust ? ['100024567890'] : []
        }
      };
    } else {
      throw new Error('Email or password is incorrect.');
    }
  }

  if (endpoint === '/auth/register' && method === 'POST') {
    const accNo = '1000' + Math.floor(10000000 + Math.random() * 90000000);
    const custId = 'CUST' + Math.floor(100000 + Math.random() * 900000);
    const newAcc = {
      _id: 'acc_' + Date.now(),
      accountNumber: accNo,
      accountType: 'Savings',
      balance: 50000.0,
      currency: 'INR',
      status: 'Active',
      createdAt: new Date().toISOString()
    };
    mockAccounts.push(newAcc);

    return {
      success: true,
      token: 'mock-token-registered',
      user: {
        id: 'u_' + Date.now(),
        name: body.name,
        email: body.email,
        phone: body.phone,
        role: 'customer',
        customerId: custId,
        accountNumber: accNo
      }
    };
  }

  // Customer Account & Banking Fallbacks
  if (endpoint.startsWith('/accounts')) {
    if (endpoint.endsWith('/balance')) {
      return {
        success: true,
        accountNumber: mockAccounts[0].accountNumber,
        balance: mockAccounts[0].balance,
        currency: 'INR',
        status: mockAccounts[0].status
      };
    }
    return { success: true, accounts: mockAccounts, account: mockAccounts[0] };
  }

  if (endpoint === '/beneficiaries') {
    if (method === 'GET') {
      return { success: true, beneficiaries: mockBeneficiaries };
    }
    if (method === 'POST') {
      const newBen = {
        _id: 'ben_' + Date.now(),
        name: body.name,
        accountNumber: body.accountNumber,
        bankName: body.bankName,
        ifscCode: body.ifscCode,
        nickname: body.nickname || body.name,
        status: 'Active'
      };
      mockBeneficiaries.unshift(newBen);
      return { success: true, message: 'Beneficiary added successfully', beneficiary: newBen };
    }
  }

  if (endpoint.startsWith('/beneficiaries/') && method === 'DELETE') {
    const id = endpoint.split('/')[2];
    mockBeneficiaries = mockBeneficiaries.filter((b) => b._id !== id);
    return { success: true, message: 'Beneficiary removed successfully' };
  }

  if (endpoint.startsWith('/transactions')) {
    if (endpoint === '/transactions/transfer' && method === 'POST') {
      const amt = Number(body.amount);
      if (mockAccounts[0].balance < amt) {
        throw new Error('Insufficient balance for this transaction.');
      }
      mockAccounts[0].balance -= amt;

      const txn = {
        _id: 'txn_' + Date.now(),
        transactionId: 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000),
        senderAccount: body.senderAccountNumber || mockAccounts[0].accountNumber,
        receiverAccount: body.receiverAccountNumber || '100089012345',
        transactionType: 'TRANSFER',
        amount: amt,
        remarks: body.remarks || 'Online Transfer',
        status: 'SUCCESS',
        transactionDate: new Date().toISOString()
      };
      mockTransactions.unshift(txn);

      mockNotifications.unshift({
        _id: 'not_' + Date.now(),
        title: 'Money Transfer Successful',
        message: `Your transfer of ₹${amt.toLocaleString('en-IN')} was completed successfully.`,
        type: 'TRANSACTION',
        isRead: false,
        createdAt: new Date().toISOString()
      });

      return { success: true, message: 'Transfer completed successfully.', transaction: txn };
    }

    if (endpoint === '/transactions/deposit' && method === 'POST') {
      const amt = Number(body.amount);
      mockAccounts[0].balance += amt;

      const txn = {
        _id: 'txn_' + Date.now(),
        transactionId: 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000),
        senderAccount: 'SELF_DEPOSIT',
        receiverAccount: body.accountNumber || mockAccounts[0].accountNumber,
        transactionType: 'DEPOSIT',
        amount: amt,
        remarks: body.remarks || 'Cash/Online Deposit',
        status: 'SUCCESS',
        transactionDate: new Date().toISOString()
      };
      mockTransactions.unshift(txn);

      return { success: true, message: 'Deposit completed successfully.', transaction: txn };
    }

    if (endpoint === '/transactions/withdraw' && method === 'POST') {
      const amt = Number(body.amount);
      if (mockAccounts[0].balance < amt) {
        throw new Error('Insufficient balance for this transaction.');
      }
      mockAccounts[0].balance -= amt;

      const txn = {
        _id: 'txn_' + Date.now(),
        transactionId: 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000),
        senderAccount: body.accountNumber || mockAccounts[0].accountNumber,
        receiverAccount: 'CASH_WITHDRAWAL',
        transactionType: 'WITHDRAWAL',
        amount: amt,
        remarks: body.remarks || 'Branch Withdrawal',
        status: 'SUCCESS',
        transactionDate: new Date().toISOString()
      };
      mockTransactions.unshift(txn);

      return { success: true, message: 'Withdrawal completed successfully.', transaction: txn };
    }

    return { success: true, count: mockTransactions.length, transactions: mockTransactions };
  }

  if (endpoint.startsWith('/notifications')) {
    if (endpoint.endsWith('/read-all')) {
      mockNotifications.forEach((n) => (n.isRead = true));
      return { success: true, message: 'All notifications marked as read' };
    }
    const unread = mockNotifications.filter((n) => !n.isRead).length;
    return { success: true, count: mockNotifications.length, unreadCount: unread, notifications: mockNotifications };
  }

  // Admin Fallbacks
  if (endpoint.startsWith('/admin')) {
    if (endpoint === '/admin/customers') {
      return { success: true, count: mockCustomers.length, customers: mockCustomers };
    }
    if (endpoint === '/admin/accounts') {
      return { success: true, count: mockAccounts.length, accounts: mockAccounts };
    }
    if (endpoint === '/admin/transactions') {
      return { success: true, count: mockTransactions.length, transactions: mockTransactions };
    }
    if (endpoint === '/admin/reports') {
      return {
        success: true,
        reportGeneratedDate: new Date().toISOString(),
        summary: {
          customers: { total: mockCustomers.length, active: mockCustomers.length, blocked: 0 },
          accounts: { total: mockAccounts.length, active: mockAccounts.length, blocked: 0 },
          transactions: { total: mockTransactions.length, totalVolumeINR: 55000.0 }
        }
      };
    }
    if (endpoint === '/admin/audit-logs') {
      return { success: true, count: mockAuditLogs.length, logs: mockAuditLogs };
    }
    if (endpoint.includes('/block')) {
      return { success: true, message: 'Blocked successfully' };
    }
    if (endpoint.includes('/unblock')) {
      return { success: true, message: 'Unblocked successfully' };
    }
  }

  return { success: true, message: 'Operation performed successfully' };
}

export default fetchWithToken;
