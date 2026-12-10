const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('dns');

// Configure public DNS servers to resolve MongoDB SRV records on Windows
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore if unsupported in environment
}

dotenv.config();

const User = require('../models/User');
const Customer = require('../models/Customer');
const Administrator = require('../models/Administrator');
const BankAccount = require('../models/BankAccount');
const Beneficiary = require('../models/Beneficiary');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');
const AuditLog = require('../models/AuditLog');

const seedDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/onlineBankingDB';
    console.log(`🔌 Connecting to MongoDB Atlas URI: ${mongoURI.replace(/:([^:@]+)@/, ':****@')}...`);
    
    await mongoose.connect(mongoURI, { serverSelectionTimeoutMS: 15000 });
    console.log(`🌱 Connected successfully to database: "${mongoose.connection.name}" on host: ${mongoose.connection.host}`);

    // Clear existing collections
    console.log('🧹 Clearing existing collections...');
    await Promise.all([
      User.deleteMany({}),
      Customer.deleteMany({}),
      Administrator.deleteMany({}),
      BankAccount.deleteMany({}),
      Beneficiary.deleteMany({}),
      Transaction.deleteMany({}),
      Notification.deleteMany({}),
      AuditLog.deleteMany({})
    ]);
    console.log('✨ All collections cleared.');

    // ==========================================
    // 1. Super Administrator
    // ==========================================
    console.log('👤 Seeding System Administrator...');
    const adminUser = await User.create({
      name: 'System Administrator',
      email: 'admin@bank.com',
      phone: '9876543210',
      password: 'Admin@123',
      role: 'admin',
      address: 'Headquarters, Banking Tower, Metro City'
    });

    await Administrator.create({
      userId: adminUser._id,
      adminId: 'ADM001',
      role: 'SUPER_ADMIN',
      department: 'Executive Administration',
      branch: 'Mahee Central Tower',
      permissions: ['MANAGE_CUSTOMERS', 'MANAGE_ACCOUNTS', 'MONITOR_TRANSACTIONS', 'GENERATE_REPORTS']
    });

    // ==========================================
    // 2. Branch Manager (Quick Fill in Frontend)
    // ==========================================
    console.log('👤 Seeding Branch Manager...');
    const managerUser = await User.create({
      name: 'Marcus Sterling',
      email: 'marcus.sterling@bank.com',
      phone: '9876543211',
      password: 'Manager@123',
      role: 'manager',
      address: 'Regional Operations HQ, Suite 400, Financial District'
    });

    await Administrator.create({
      userId: managerUser._id,
      adminId: 'MGR001',
      role: 'BRANCH_MANAGER',
      department: 'Retail Banking & Operations',
      branch: 'Downtown Financial Branch',
      permissions: ['MANAGE_CUSTOMERS', 'MANAGE_ACCOUNTS', 'MONITOR_TRANSACTIONS', 'GENERATE_REPORTS']
    });

    // ==========================================
    // 3. Customer 1: John Doe (Primary Demo Customer)
    // ==========================================
    console.log('👤 Seeding Demo Customer 1 (John Doe)...');
    const custUser1 = await User.create({
      name: 'John Doe',
      email: 'customer@bank.com',
      phone: '9876501234',
      password: 'Password@123',
      role: 'customer',
      address: '42 Wall Street, Financial District, NY'
    });

    const cust1 = await Customer.create({
      userId: custUser1._id,
      customerId: 'CUST100245',
      accountNumbers: ['100024567890'],
      status: 'Active'
    });

    const bankAcc1 = await BankAccount.create({
      accountNumber: '100024567890',
      customerId: cust1._id,
      accountType: 'Savings',
      balance: 50000.0,
      currency: 'INR',
      status: 'Active'
    });

    // ==========================================
    // 4. Customer 2: Sarah Smith (Transfer Beneficiary)
    // ==========================================
    console.log('👤 Seeding Demo Customer 2 (Sarah Smith)...');
    const custUser2 = await User.create({
      name: 'Sarah Smith',
      email: 'sarah@bank.com',
      phone: '9876509999',
      password: 'Password@123',
      role: 'customer',
      address: '742 Evergreen Terrace, Springfield'
    });

    const cust2 = await Customer.create({
      userId: custUser2._id,
      customerId: 'CUST100890',
      accountNumbers: ['100089012345'],
      status: 'Active'
    });

    const bankAcc2 = await BankAccount.create({
      accountNumber: '100089012345',
      customerId: cust2._id,
      accountType: 'Savings',
      balance: 25000.0,
      currency: 'INR',
      status: 'Active'
    });

    // ==========================================
    // 5. Customer 3: Robert Johnson (Current/Corporate Account)
    // ==========================================
    console.log('👤 Seeding Demo Customer 3 (Robert Johnson - Business)...');
    const custUser3 = await User.create({
      name: 'Robert Johnson',
      email: 'robert.j@bank.com',
      phone: '9876505555',
      password: 'Password@123',
      role: 'customer',
      address: '1200 Market Street, Tech Corridor, CA'
    });

    const cust3 = await Customer.create({
      userId: custUser3._id,
      customerId: 'CUST100312',
      accountNumbers: ['100031256789'],
      status: 'Active'
    });

    const bankAcc3 = await BankAccount.create({
      accountNumber: '100031256789',
      customerId: cust3._id,
      accountType: 'Current',
      balance: 120000.0,
      currency: 'INR',
      status: 'Active'
    });

    // ==========================================
    // 6. Customer 4: Alex Rivera (Blocked Account for Admin Showcase)
    // ==========================================
    console.log('👤 Seeding Demo Customer 4 (Alex Rivera - Blocked)...');
    const custUser4 = await User.create({
      name: 'Alex Rivera',
      email: 'alex.rivera@bank.com',
      phone: '9876507777',
      password: 'Password@123',
      role: 'customer',
      address: '55 Sunset Boulevard, Los Angeles, CA'
    });

    const cust4 = await Customer.create({
      userId: custUser4._id,
      customerId: 'CUST100450',
      accountNumbers: ['100045098765'],
      status: 'Blocked'
    });

    await BankAccount.create({
      accountNumber: '100045098765',
      customerId: cust4._id,
      accountType: 'Savings',
      balance: 8500.0,
      currency: 'INR',
      status: 'Blocked'
    });

    // ==========================================
    // 7. Beneficiaries
    // ==========================================
    console.log('🤝 Seeding Beneficiaries...');
    await Beneficiary.create([
      {
        customerId: cust1._id,
        name: 'Sarah Smith',
        accountNumber: '100089012345',
        bankName: 'Mahee Bank',
        ifscCode: 'MAHE000100',
        nickname: 'Sarah (Sister)',
        status: 'Active'
      },
      {
        customerId: cust1._id,
        name: 'Robert Johnson',
        accountNumber: '100031256789',
        bankName: 'Mahee Commercial Bank',
        ifscCode: 'MAHE000200',
        nickname: 'Robert (Consultant)',
        status: 'Active'
      },
      {
        customerId: cust2._id,
        name: 'John Doe',
        accountNumber: '100024567890',
        bankName: 'Mahee Bank',
        ifscCode: 'MAHE000100',
        nickname: 'John (Brother)',
        status: 'Active'
      }
    ]);

    // ==========================================
    // 8. Sample Transactions
    // ==========================================
    console.log('💳 Seeding Transactions...');
    const now = Date.now();
    await Transaction.create([
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: 'SELF_DEPOSIT',
        receiverAccount: '100024567890',
        transactionType: 'DEPOSIT',
        amount: 50000.0,
        remarks: 'Initial Account Activation Deposit',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 5)
      },
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: '100024567890',
        receiverAccount: '100089012345',
        transactionType: 'TRANSFER',
        amount: 5000.0,
        remarks: 'Monthly Allowance Transfer',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 3)
      },
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: '100024567890',
        receiverAccount: 'ATM_WITHDRAWAL',
        transactionType: 'WITHDRAWAL',
        amount: 2000.0,
        remarks: 'ATM Cash Withdrawal - Main Branch',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 2)
      },
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: 'SELF_DEPOSIT',
        receiverAccount: '100089012345',
        transactionType: 'DEPOSIT',
        amount: 30000.0,
        remarks: 'Monthly Salary Credit',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 4)
      },
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: 'SELF_DEPOSIT',
        receiverAccount: '100031256789',
        transactionType: 'DEPOSIT',
        amount: 120000.0,
        remarks: 'Commercial Business Capital Funding',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 6)
      },
      {
        transactionId: 'TXN' + Math.floor(100000000 + Math.random() * 900000000),
        senderAccount: '100031256789',
        receiverAccount: '100024567890',
        transactionType: 'TRANSFER',
        amount: 10000.0,
        remarks: 'Consulting Project Milestone Invoice',
        status: 'SUCCESS',
        transactionDate: new Date(now - 86400000 * 1)
      }
    ]);

    // ==========================================
    // 9. Notifications
    // ==========================================
    console.log('🔔 Seeding Notifications...');
    await Notification.create([
      {
        customerId: cust1._id,
        title: 'Welcome to Mahee Bank',
        message: 'Your account 100024567890 has been activated with ₹50,000.00 initial balance.',
        type: 'SYSTEM',
        isRead: true
      },
      {
        customerId: cust1._id,
        title: 'Money Transfer Successful',
        message: 'Your transfer of ₹5,000.00 to Sarah Smith (100089012345) was completed successfully.',
        type: 'TRANSACTION',
        isRead: true
      },
      {
        customerId: cust1._id,
        title: 'Security Alert: New Sign-in',
        message: 'A successful login to your banking portal was verified from IP 127.0.0.1.',
        type: 'SECURITY',
        isRead: false
      },
      {
        customerId: cust2._id,
        title: 'Welcome to Mahee Bank',
        message: 'Your account 100089012345 has been activated with ₹25,000.00 initial balance.',
        type: 'SYSTEM',
        isRead: true
      },
      {
        customerId: cust2._id,
        title: 'Funds Received',
        message: '₹5,000.00 was credited to your account from John Doe (100024567890).',
        type: 'TRANSACTION',
        isRead: false
      },
      {
        customerId: cust3._id,
        title: 'Commercial Account Verified',
        message: 'Your Current Account 100031256789 has been verified for business operations.',
        type: 'ACCOUNT',
        isRead: true
      },
      {
        customerId: cust4._id,
        title: 'Account Restricted',
        message: 'Your account has been temporarily restricted for compliance documentation verification.',
        type: 'SECURITY',
        isRead: false
      }
    ]);

    // ==========================================
    // 10. System Audit Logs
    // ==========================================
    console.log('📝 Seeding Audit Logs...');
    await AuditLog.create([
      {
        userId: adminUser._id,
        action: 'SYSTEM_INITIALIZATION',
        description: 'Banking database initialized with default schema & configurations.',
        ipAddress: '127.0.0.1'
      },
      {
        userId: adminUser._id,
        action: 'ADMIN_SETUP',
        description: 'Super Administrator and Branch Manager profiles configured.',
        ipAddress: '127.0.0.1'
      },
      {
        userId: custUser1._id,
        action: 'USER_REGISTER',
        description: 'Customer registered with email customer@bank.com',
        ipAddress: '127.0.0.1'
      },
      {
        userId: custUser1._id,
        action: 'USER_LOGIN',
        description: 'User customer@bank.com (customer) logged in successfully.',
        ipAddress: '127.0.0.1'
      },
      {
        userId: adminUser._id,
        action: 'ADMIN_BLOCK_CUSTOMER',
        description: 'Blocked customer CUST100450 for compliance review.',
        ipAddress: '127.0.0.1'
      }
    ]);

    // Summary output
    console.log('\n=============================================');
    console.log('✅ MONGO DB ATLAS DATABASE CREATED & POPULATED!');
    console.log(`📂 Database Name: ${mongoose.connection.name}`);
    console.log('📊 Collections Created:');
    console.log('   - users          : 6 accounts (Admin, Manager, 4 Customers)');
    console.log('   - customers      : 4 customer records');
    console.log('   - administrators : 2 administrator/manager records');
    console.log('   - bankaccounts   : 4 bank accounts (Savings & Current)');
    console.log('   - beneficiaries  : 3 beneficiary mappings');
    console.log('   - transactions   : 6 transaction records');
    console.log('   - notifications  : 7 system & user alerts');
    console.log('   - auditlogs      : 5 security audit trail entries');
    console.log('=============================================');
    console.log('🔑 Quick Login Credentials:');
    console.log('   👤 Customer:  customer@bank.com        / Password@123');
    console.log('   👔 Manager:   marcus.sterling@bank.com / Manager@123');
    console.log('   🛡️  Admin:     admin@bank.com           / Admin@123');
    console.log('=============================================\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
