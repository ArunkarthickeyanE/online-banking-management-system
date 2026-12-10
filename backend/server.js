require('dotenv').config();
const express = require('express');
const cors = require('cors');
const dbSingleton = require('./config/db');
const errorHandler = require('./middleware/errorHandler');

const app = express();

// Body Parser & CORS
app.use(express.json());
app.use(cors());

// Connect to MongoDB using Singleton pattern
dbSingleton.connect();

// Route Imports
const authRoutes = require('./routes/authRoutes');
const customerRoutes = require('./routes/customerRoutes');
const accountRoutes = require('./routes/accountRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const beneficiaryRoutes = require('./routes/beneficiaryRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const adminRoutes = require('./routes/adminRoutes');

// API Mount Points
app.use('/api/auth', authRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/beneficiaries', beneficiaryRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Online Banking Management System API Server',
    status: 'Active',
    version: '1.0.0',
    timestamp: new Date()
  });
});

// Global Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Online Banking Server running on port ${PORT}`);
});
