import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import fetchWithToken from '../services/api';
import BalanceCard from '../components/BalanceCard';
import TransactionTable from '../components/TransactionTable';
import { ArrowRight, Bell, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CustomerDashboard = () => {
  const { user } = useContext(AuthContext);
  const [account, setAccount] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const accData = await fetchWithToken('/accounts');
      if (accData.accounts && accData.accounts.length > 0) {
        setAccount(accData.accounts[0]);
      }

      const txnData = await fetchWithToken('/transactions');
      if (txnData.transactions) {
        setTransactions(txnData.transactions.slice(0, 5));
      }

      const notifData = await fetchWithToken('/notifications');
      if (notifData.notifications) {
        setNotifications(notifData.notifications.slice(0, 3));
      }
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>
            Welcome back, {user?.name || 'Customer'}!
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
            Overview of your bank accounts and recent activity.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#ecfdf5', color: '#047857', padding: '0.5rem 0.875rem', borderRadius: '8px', fontSize: '0.8125rem', fontWeight: '600' }}>
          <ShieldCheck size={16} />
          <span>256-Bit SSL Encrypted Session</span>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <BalanceCard account={account} />

        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '0.9375rem', fontWeight: '600', color: '#0f172a', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bell size={16} color="#2563eb" />
                Alerts & Notifications
              </h3>
              <button onClick={() => navigate('/notifications')} style={{ background: 'none', border: 'none', color: '#2563eb', fontSize: '0.75rem', fontWeight: '600', cursor: 'pointer' }}>
                View All
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {notifications.length === 0 ? (
                <div style={{ fontSize: '0.8125rem', color: '#94a3b8' }}>No recent notifications.</div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif._id}
                    style={{
                      padding: '0.75rem',
                      backgroundColor: notif.isRead ? '#f8fafc' : '#eff6ff',
                      borderRadius: '8px',
                      borderLeft: `3px solid ${notif.isRead ? '#cbd5e1' : '#2563eb'}`
                    }}
                  >
                    <div style={{ fontSize: '0.8125rem', fontWeight: '600', color: '#0f172a' }}>{notif.title}</div>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '2px' }}>{notif.message}</div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid #e2e8f0', fontSize: '0.75rem', color: '#64748b' }}>
            IFSC Code: <span style={{ fontWeight: '600', color: '#0f172a' }}>MAHE000100</span> | Branch: Metro Central
          </div>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#0f172a' }}>Recent Transactions</h3>
            <p style={{ fontSize: '0.8125rem', color: '#64748b' }}>Latest financial deposits, transfers, and withdrawals</p>
          </div>
          <button
            onClick={() => navigate('/transactions')}
            className="btn btn-secondary"
            style={{ fontSize: '0.8125rem', padding: '0.375rem 0.875rem' }}
          >
            View All Transactions <ArrowRight size={14} />
          </button>
        </div>

        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
};

export default CustomerDashboard;
