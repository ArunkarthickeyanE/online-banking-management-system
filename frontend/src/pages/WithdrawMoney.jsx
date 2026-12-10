import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WithdrawMoney = () => {
  const [accounts, setAccounts] = useState([]);
  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [withdrawSuccess, setWithdrawSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchWithToken('/accounts').then((res) => {
      if (res.accounts && res.accounts.length > 0) {
        setAccounts(res.accounts);
        setAccount(res.accounts[0]);
      }
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const amt = Number(amount);
    if (isNaN(amt) || amt <= 0) {
      setError('Please enter a valid withdrawal amount.');
      return;
    }

    if (account && account.balance < amt) {
      setError('Insufficient balance for this transaction.');
      return;
    }

    setShowConfirmModal(true);
  };

  const handleExecuteWithdrawal = async () => {
    setShowConfirmModal(false);
    setLoading(true);
    setError('');

    try {
      const res = await fetchWithToken('/transactions/withdraw', {
        method: 'POST',
        body: JSON.stringify({
          accountNumber: account?.accountNumber || '100024567890',
          amount: Number(amount),
          remarks
        })
      });

      if (res.success) {
        setWithdrawSuccess(res.transaction);
        setAccount((prev) => (prev ? { ...prev, balance: prev.balance - Number(amount) } : prev));
      }
    } catch (err) {
      setError(err.message || 'Withdrawal failed. Insufficient funds.');
    } finally {
      setLoading(false);
    }
  };

  if (withdrawSuccess) {
    return (
      <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '50%', marginBottom: '1rem' }}>
            <CheckCircle2 size={48} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Withdrawal Successful</h2>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Cash has been debited from your savings account.
          </p>
          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '10px', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>Txn ID:</span>
              <span style={{ fontWeight: '600', fontFamily: 'monospace' }}>{withdrawSuccess.transactionId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Amount Withdrawn:</span>
              <span style={{ fontWeight: '700', color: '#ef4444' }}>-₹{Number(withdrawSuccess.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
          <button onClick={() => navigate('/dashboard')} className="btn btn-primary">
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>Withdraw Money</h1>
      <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>Withdraw cash from your bank account</p>

      <div className="card">
        <div style={{ backgroundColor: '#f8fafc', padding: '0.875rem 1rem', borderRadius: '8px', marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', border: '1px solid #e2e8f0' }}>
          <span style={{ fontSize: '0.875rem', color: '#64748b' }}>Available Balance:</span>
          <span style={{ fontSize: '1rem', fontWeight: '700', color: '#0f172a' }}>
            ₹{Number(account?.balance ?? 50000).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </span>
        </div>

        {error && <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Source Account</label>
            {accounts.length > 1 ? (
              <select
                className="form-control"
                value={account?._id || ''}
                onChange={(e) => {
                  const acc = accounts.find((a) => a._id === e.target.value);
                  if (acc) setAccount(acc);
                }}
              >
                {accounts.map((acc) => (
                  <option key={acc._id} value={acc._id}>
                    {acc.accountNumber} ({acc.accountType} - ₹{Number(acc.balance).toLocaleString('en-IN')})
                  </option>
                ))}
              </select>
            ) : (
              <input type="text" className="form-control" value={`${account?.accountNumber || '100024567890'} (${account?.accountType || 'Savings'})`} readOnly />
            )}
          </div>

          <div className="form-group">
            <label className="form-label">Withdrawal Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter amount to withdraw"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }} disabled={loading}>
            <ArrowUpRight size={18} /> {loading ? 'Processing...' : 'Withdraw Money'}
          </button>
        </form>
      </div>

      <ConfirmationModal
        isOpen={showConfirmModal}
        title="Confirm Cash Withdrawal"
        onConfirm={handleExecuteWithdrawal}
        onCancel={() => setShowConfirmModal(false)}
      >
        <div>Withdraw ₹{Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })} from account {account?.accountNumber}?</div>
      </ConfirmationModal>
    </div>
  );
};

export default WithdrawMoney;
