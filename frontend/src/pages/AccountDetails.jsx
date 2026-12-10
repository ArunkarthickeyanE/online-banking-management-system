import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { CreditCard, Send, ArrowDownRight, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AccountDetails = () => {
  const [account, setAccount] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadAccount();
  }, []);

  const loadAccount = async () => {
    try {
      setLoading(true);
      const res = await fetchWithToken('/accounts');
      if (res.accounts && res.accounts.length > 0) {
        setAccount(res.accounts[0]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const balance = account?.balance ?? 50000.0;
  const accNo = account?.accountNumber || '100024567890';

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Account Details</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Comprehensive summary of your primary bank account</p>
        </div>
        <StatusBadge status={account?.status || 'Active'} />
      </div>

      <div className="card" style={{ background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', color: '#ffffff', padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8', letterSpacing: '0.05em' }}>Account Number</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', fontFamily: 'monospace', letterSpacing: '0.1em', marginTop: '4px' }}>
              {accNo.replace(/(\d{4})/g, '$1 ').trim()}
            </div>
          </div>
          <CreditCard size={36} color="#60a5fa" />
        </div>

        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#94a3b8' }}>Available Balance</span>
          <div style={{ fontSize: '2.5rem', fontWeight: '700', color: '#ffffff' }}>
            ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
          Specification Breakdown
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>Account Type</span>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>{account?.accountType || 'Savings'} Account</span>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>Currency</span>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>{account?.currency || 'INR'} (Indian Rupee)</span>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>IFSC Code</span>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>MAHE000100</span>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>Branch Name</span>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>Metro Central Main Branch</span>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>Opening Date</span>
            <span style={{ fontWeight: '600', color: '#0f172a' }}>
              {account?.createdAt ? new Date(account.createdAt).toLocaleDateString('en-IN') : '25 Sep 2024'}
            </span>
          </div>
          <div>
            <span style={{ color: '#64748b', display: 'block' }}>Account Status</span>
            <span style={{ fontWeight: '600', color: '#10b981' }}>Active & Operational</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.75rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
          <button onClick={() => navigate('/transfer')} className="btn btn-primary" style={{ flex: 1 }}>
            <Send size={16} /> Transfer Money
          </button>
          <button onClick={() => navigate('/deposit')} className="btn btn-secondary" style={{ flex: 1 }}>
            <ArrowDownRight size={16} /> Deposit
          </button>
          <button onClick={() => navigate('/withdraw')} className="btn btn-secondary" style={{ flex: 1 }}>
            <ArrowUpRight size={16} /> Withdraw
          </button>
        </div>
      </div>
    </div>
  );
};

export default AccountDetails;
