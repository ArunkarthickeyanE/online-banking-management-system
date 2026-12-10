require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns');

// Configure public DNS servers to resolve MongoDB SRV records on Windows
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore if unsupported in environment
}

class DatabaseSingleton {
  constructor() {
    if (!DatabaseSingleton.instance) {
      this.isConnected = false;
      DatabaseSingleton.instance = this;
    }
    return DatabaseSingleton.instance;
  }

  async connect() {
    if (this.isConnected) {
      console.log('⚡ Using existing MongoDB connection instance (Singleton)');
      return;
    }

    const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/onlineBankingDB';

    try {
      const conn = await mongoose.connect(mongoURI, {
        serverSelectionTimeoutMS: 10000
      });
      this.isConnected = true;
      console.log(`✅ MongoDB Connected (Singleton): ${conn.connection.host}`);
    } catch (error) {
      console.warn(`⚠️ MongoDB server connection failed: ${error.message}`);
      console.warn(`ℹ️ Backend running in Memory / Mock Mongo Mode for seamless demonstration.`);
      this.isConnected = false;
    }
  }
}

const dbInstance = new DatabaseSingleton();

module.exports = dbInstance;
