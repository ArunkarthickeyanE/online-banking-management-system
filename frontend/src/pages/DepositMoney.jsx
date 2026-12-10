import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import ConfirmationModal from '../components/ConfirmationModal';
import { ArrowDownRight, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DepositMoney = () => {
  const [accounts, setAccounts] = useState([]);
  const [account, setAccount] = useState(null);
  const [amount, setAmount] = useState('');
  const [remarks, setRemarks] = useState('');
  const [error, setError] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [depositSuccess, setDepositSuccess] = useState(null);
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
      setError('Please enter a valid deposit amount.');
      return;
    }
    setShowConfirmModal(true);
  };

  const handleExecuteDeposit = async () => {
    setShowConfirmModal(false);
    setLoading(true);
    setError('');

    try {
      const res = await fetchWithToken('/transactions/deposit', {
        method: 'POST',
        body: JSON.stringify({
          accountNumber: account?.accountNumber || '100024567890',
          amount: Number(amount),
          remarks
        })
      });

      if (res.success) {
        setDepositSuccess(res.transaction);
        setAccount((prev) => (prev ? { ...prev, balance: prev.balance + Number(amount) } : prev));
      }
    } catch (err) {
      setError(err.message || 'Deposit failed');
    } finally {
      setLoading(false);
    }
  };

  if (depositSuccess) {
    return (
      <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
        <div className="card" style={{ textAlign: 'center', padding: '2.5rem' }}>
          <div style={{ display: 'inline-flex', padding: '1rem', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '50%', marginBottom: '1rem' }}>
            <CheckCircle2 size={48} />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Deposit Successful</h2>
          <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>
            Your account balance has been updated instantly.
          </p>
          <div style={{ backgroundColor: '#f8fafc', padding: '1.25rem', borderRadius: '10px', textAlign: 'left', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: '#64748b' }}>Txn ID:</span>
              <span style={{ fontWeight: '600', fontFamily: 'monospace' }}>{depositSuccess.transactionId}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Amount Deposited:</span>
              <span style={{ fontWeight: '700', color: '#10b981' }}>+₹{Number(depositSuccess.amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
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
      <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>Deposit Money</h1>
      <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1.5rem' }}>Deposit cash or online funds into your bank account</p>

      <div className="card">
        {error && <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem' }}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Select Target Account</label>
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
            <label className="form-label">Deposit Amount (₹)</label>
            <input
              type="number"
              className="form-control"
              placeholder="Enter amount to deposit"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Remarks</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Salary / Cash Deposit"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.75rem' }} disabled={loading}>
            <ArrowDownRight size={18} /> {loading ? 'Processing...' : 'Deposit Money'}
          </button>
        </form>
      </div>

      <ConfirmationModal
        isOpen={showConfirmModal}
        title="Confirm Cash Deposit"
        onConfirm={handleExecuteDeposit}
        onCancel={() => setShowConfirmModal(false)}
      >
        <div>Deposit ₹{Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })} into account {account?.accountNumber}?</div>
      </ConfirmationModal>
    </div>
  );
};

export default DepositMoney;
