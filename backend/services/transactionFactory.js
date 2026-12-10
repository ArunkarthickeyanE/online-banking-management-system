// Factory Design Pattern for Banking Transactions

class BaseTransaction {
  constructor(senderAccount, receiverAccount, amount, remarks) {
    this.senderAccount = senderAccount;
    this.receiverAccount = receiverAccount;
    this.amount = Number(amount);
    this.remarks = remarks || '';
    this.transactionId = 'TXN' + Math.floor(1000000000 + Math.random() * 9000000000);
    this.transactionDate = new Date();
  }

  validate() {
    if (isNaN(this.amount) || this.amount <= 0) {
      throw new Error('Transaction amount must be a positive number.');
    }
  }
}

class TransferTransaction extends BaseTransaction {
  constructor(senderAccount, receiverAccount, amount, remarks) {
    super(senderAccount, receiverAccount, amount, remarks);
    this.transactionType = 'TRANSFER';
  }

  validate() {
    super.validate();
    if (!this.receiverAccount) {
      throw new Error('Receiver account is required for transfer.');
    }
    if (this.senderAccount === this.receiverAccount) {
      throw new Error('Sender and Receiver accounts cannot be identical.');
    }
  }
}

class DepositTransaction extends BaseTransaction {
  constructor(accountNumber, amount, remarks) {
    super('SELF_DEPOSIT', accountNumber, amount, remarks || 'Self Cash/Online Deposit');
    this.transactionType = 'DEPOSIT';
  }

  validate() {
    super.validate();
    if (!this.receiverAccount) {
      throw new Error('Target account for deposit is required.');
    }
  }
}

class WithdrawalTransaction extends BaseTransaction {
  constructor(accountNumber, amount, remarks) {
    super(accountNumber, 'CASH_WITHDRAWAL', amount, remarks || 'ATM / Branch Withdrawal');
    this.transactionType = 'WITHDRAWAL';
  }

  validate() {
    super.validate();
    if (!this.senderAccount) {
      throw new Error('Source account for withdrawal is required.');
    }
  }
}

// Transaction Factory
class TransactionFactory {
  static createTransaction(type, payload) {
    let txn;
    switch (type.toUpperCase()) {
      case 'TRANSFER':
        txn = new TransferTransaction(
          payload.senderAccount,
          payload.receiverAccount,
          payload.amount,
          payload.remarks
        );
        break;
      case 'DEPOSIT':
        txn = new DepositTransaction(payload.accountNumber, payload.amount, payload.remarks);
        break;
      case 'WITHDRAWAL':
        txn = new WithdrawalTransaction(payload.accountNumber, payload.amount, payload.remarks);
        break;
      default:
        throw new Error(`Invalid transaction type: ${type}`);
    }
    txn.validate();
    return txn;
  }
}

module.exports = TransactionFactory;
