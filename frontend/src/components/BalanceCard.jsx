import React from 'react';
import { Send, ArrowDownRight, ArrowUpRight, Users, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BalanceCard = ({ account }) => {
  const [showBalance, setShowBalance] = React.useState(true);
  const navigate = useNavigate();

  const balance = account?.balance ?? 50000.0;
  const accNo = account?.accountNumber || '100024567890';
  const maskedAcc = 'XXXX XXXX ' + accNo.slice(-4);

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
        borderRadius: '16px',
        padding: '1.75rem',
        color: '#ffffff',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.2)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
        <div>
          <span style={{ fontSize: '0.8125rem', textTransform: 'uppercase', tracking: '0.05em', color: '#94a3b8' }}>
            Primary Savings Account
          </span>
          <div style={{ fontSize: '0.9375rem', fontWeight: '500', color: '#e2e8f0', marginTop: '2px' }}>
            {maskedAcc}
          </div>
        </div>
        <button
          onClick={() => setShowBalance(!showBalance)}
          style={{ background: 'rgba(255, 255, 255, 0.1)', border: 'none', color: '#ffffff', padding: '0.375rem 0.625rem', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem' }}
        >
          {showBalance ? <EyeOff size={14} /> : <Eye size={14} />}
          {showBalance ? 'Hide' : 'Show'}
        </button>
      </div>

      <div style={{ marginBottom: '1.75rem' }}>
        <div style={{ fontSize: '0.75rem', color: '#94a3b8', textTransform: 'uppercase' }}>Available Balance</div>
        <div style={{ fontSize: '2.25rem', fontWeight: '700', letterSpacing: '-0.02em', color: '#ffffff', margin: '0.25rem 0' }}>
          {showBalance ? `₹${balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}` : '••••••••'}
        </div>
        <div style={{ fontSize: '0.75rem', color: '#10b981', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <span>● Status: Active & Secured</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
        <button
          onClick={() => navigate('/transfer')}
          style={{ background: 'rgba(255, 255, 255, 0.12)', border: 'none', color: '#ffffff', padding: '0.625rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', transition: 'background 0.2s' }}
        >
          <Send size={18} />
          Transfer
        </button>
        <button
          onClick={() => navigate('/deposit')}
          style={{ background: 'rgba(255, 255, 255, 0.12)', border: 'none', color: '#ffffff', padding: '0.625rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', transition: 'background 0.2s' }}
        >
          <ArrowDownRight size={18} />
          Deposit
        </button>
        <button
          onClick={() => navigate('/withdraw')}
          style={{ background: 'rgba(255, 255, 255, 0.12)', border: 'none', color: '#ffffff', padding: '0.625rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', transition: 'background 0.2s' }}
        >
          <ArrowUpRight size={18} />
          Withdraw
        </button>
        <button
          onClick={() => navigate('/beneficiaries')}
          style={{ background: 'rgba(255, 255, 255, 0.12)', border: 'none', color: '#ffffff', padding: '0.625rem', borderRadius: '8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.375rem', fontSize: '0.75rem', transition: 'background 0.2s' }}
        >
          <Users size={18} />
          Beneficiary
        </button>
      </div>
    </div>
  );
};

export default BalanceCard;
