import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import { Users, CreditCard, Activity, ShieldAlert, FileText, TrendingUp } from 'lucide-react';

const AdminDashboard = () => {
  const [reports, setReports] = useState(null);
  const [recentTxns, setRecentTxns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAdminStats();
  }, []);

  const loadAdminStats = async () => {
    try {
      setLoading(true);
      const repData = await fetchWithToken('/admin/reports');
      setReports(repData.summary);

      const txnData = await fetchWithToken('/admin/transactions');
      if (txnData.transactions) {
        setRecentTxns(txnData.transactions.slice(0, 5));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Administrator Control Panel</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Bank system health, customer accounts monitoring, and analytics summary</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.875rem', backgroundColor: '#eff6ff', color: '#2563eb', borderRadius: '12px' }}>
            <Users size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Total Customers</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>{reports?.customers?.total ?? 2}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.875rem', backgroundColor: '#ecfdf5', color: '#10b981', borderRadius: '12px' }}>
            <CreditCard size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Active Accounts</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>{reports?.accounts?.active ?? 2}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.875rem', backgroundColor: '#fef3c7', color: '#d97706', borderRadius: '12px' }}>
            <Activity size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Total Transactions</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>{reports?.transactions?.total ?? 2}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '0.875rem', backgroundColor: '#fef2f2', color: '#ef4444', borderRadius: '12px' }}>
            <ShieldAlert size={24} />
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', fontWeight: '600' }}>Blocked Accounts</span>
            <div style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>{reports?.accounts?.blocked ?? 0}</div>
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>
          Live System Transaction Stream
        </h3>

        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Txn ID</th>
                <th>Type</th>
                <th>Sender Account</th>
                <th>Receiver Account</th>
                <th>Amount</th>
                <th>Date & Time</th>
              </tr>
            </thead>
            <tbody>
              {recentTxns.map((txn) => (
                <tr key={txn._id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: '600' }}>{txn.transactionId}</td>
                  <td><span className="badge badge-info">{txn.transactionType}</span></td>
                  <td>{txn.senderAccount}</td>
                  <td>{txn.receiverAccount}</td>
                  <td style={{ fontWeight: '700' }}>₹{Number(txn.amount).toLocaleString('en-IN')}</td>
                  <td>{new Date(txn.transactionDate).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
