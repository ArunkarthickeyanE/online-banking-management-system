const AuditLog = require('../models/AuditLog');

class AuditService {
  static async log(userId, action, description, ipAddress = '127.0.0.1') {
    try {
      await AuditLog.create({
        userId: userId || null,
        action,
        description,
        ipAddress,
        timestamp: new Date()
      });
      console.log(`📝 AuditLog: [${action}] ${description}`);
    } catch (err) {
      console.error('AuditLog error:', err.message);
    }
  }
}

module.exports = AuditService;
