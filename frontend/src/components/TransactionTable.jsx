import React, { useContext } from 'react';
import StatusBadge from './StatusBadge';
import { ArrowDownLeft, ArrowUpRight, Repeat } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const TransactionTable = ({ transactions, onSelectTransaction }) => {
  const { user } = useContext(AuthContext) || {};
  const userAccounts = user?.accountNumbers || [];
  const isAdminOrManager = user?.role === 'admin' || user?.role === 'manager';

  if (!transactions || transactions.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#64748b' }}>
        No transactions found matching criteria.
      </div>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table">
        <thead>
          <tr>
            <th>Txn ID</th>
            <th>Type</th>
            <th>Sender / Receiver</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((txn) => {
            const isDeposit = txn.transactionType === 'DEPOSIT';
            const isWithdraw = txn.transactionType === 'WITHDRAWAL';
            const isTransfer = txn.transactionType === 'TRANSFER';

            // Check if transaction is a credit for the currently logged-in user
            let isCredit = false;
            if (txn.isCredit !== undefined) {
              isCredit = txn.isCredit;
            } else if (isDeposit) {
              isCredit = true;
            } else if (isWithdraw) {
              isCredit = false;
            } else if (isTransfer) {
              const isReceiver = userAccounts.includes(txn.receiverAccount);
              const isSender = userAccounts.includes(txn.senderAccount);
              if (isReceiver && !isSender) isCredit = true;
              else isCredit = false;
            }

            const isReceivedTransfer = isTransfer && isCredit;
            const isSentTransfer = isTransfer && !isCredit;

            const displayType =
              txn.displayType ||
              (isDeposit
                ? 'Deposit'
                : isWithdraw
                ? 'Withdrawal'
                : isAdminOrManager
                ? 'Transfer'
                : isReceivedTransfer
                ? 'Transfer Received'
                : 'Transfer Sent');

            const enrichedTxn = {
              ...txn,
              isCredit,
              displayType
            };

            return (
              <tr key={txn._id || txn.transactionId}>
                <td style={{ fontFamily: 'monospace', fontWeight: '600', color: '#0f172a' }}>
                  {txn.transactionId}
                </td>
                <td>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      fontSize: '0.8125rem',
                      fontWeight: '600',
                      color: isCredit ? '#047857' : isWithdraw ? '#b91c1c' : isAdminOrManager ? '#2563eb' : '#b91c1c'
                    }}
                  >
                    {isCredit && <ArrowDownLeft size={15} color="#10b981" />}
                    {!isCredit && isWithdraw && <ArrowUpRight size={15} color="#ef4444" />}
                    {!isCredit && !isWithdraw && !isAdminOrManager && <ArrowUpRight size={15} color="#ef4444" />}
                    {isAdminOrManager && !isDeposit && !isWithdraw && <Repeat size={15} color="#2563eb" />}
                    {displayType}
                  </span>
                </td>
                <td style={{ fontSize: '0.8125rem' }}>
                  {isDeposit ? (
                    <span style={{ color: '#0f172a', fontWeight: '500' }}>Self Cash Deposit</span>
                  ) : isWithdraw ? (
                    <span style={{ color: '#0f172a', fontWeight: '500' }}>Branch ATM Cash</span>
                  ) : isAdminOrManager ? (
                    <span>
                      {txn.senderName || txn.senderAccount} &rarr; {txn.receiverName || txn.receiverAccount}
                    </span>
                  ) : isReceivedTransfer ? (
                    <span>
                      <strong style={{ color: '#047857' }}>From:</strong>{' '}
                      {txn.senderName ? `${txn.senderName} (${txn.senderAccount})` : txn.senderAccount}
                    </span>
                  ) : (
                    <span>
                      <strong style={{ color: '#b91c1c' }}>To:</strong>{' '}
                      {txn.receiverName ? `${txn.receiverName} (${txn.receiverAccount})` : txn.receiverAccount}
                    </span>
                  )}
                </td>
                <td
                  style={{
                    fontWeight: '700',
                    fontSize: '0.875rem',
                    color: isAdminOrManager
                      ? isDeposit
                        ? '#10b981'
                        : isWithdraw
                        ? '#ef4444'
                        : '#0f172a'
                      : isCredit
                      ? '#10b981'
                      : '#ef4444'
                  }}
                >
                  {isAdminOrManager
                    ? isDeposit
                      ? '+'
                      : isWithdraw
                      ? '-'
                      : ''
                    : isCredit
                    ? '+'
                    : '-'}
                  ₹{Number(txn.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </td>
                <td style={{ fontSize: '0.8125rem', color: '#64748b' }}>
                  {new Date(txn.transactionDate).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                  })}
                </td>
                <td>
                  <StatusBadge status={txn.status} />
                </td>
                <td>
                  <button
                    className="btn btn-secondary"
                    style={{ padding: '0.25rem 0.625rem', fontSize: '0.75rem' }}
                    onClick={() => onSelectTransaction && onSelectTransaction(enrichedTxn)}
                  >
                    View
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;
