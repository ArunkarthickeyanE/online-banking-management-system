import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { Lock, Unlock } from 'lucide-react';

const AdminAccounts = () => {
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    loadAccounts();
  }, []);

  const loadAccounts = async () => {
    try {
      const res = await fetchWithToken('/admin/accounts');
      if (res.accounts) {
        setAccounts(res.accounts);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleBlock = async (id) => {
    try {
      const res = await fetchWithToken(`/admin/accounts/${id}/block`, { method: 'PUT' });
      if (res.success) loadAccounts();
    } catch (err) {
      alert(err.message || 'Block account failed');
    }
  };

  const handleUnblock = async (id) => {
    try {
      const res = await fetchWithToken(`/admin/accounts/${id}/unblock`, { method: 'PUT' });
      if (res.success) loadAccounts();
    } catch (err) {
      alert(err.message || 'Unblock account failed');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Admin Bank Account Management</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Overview of all savings and current accounts across the banking system</p>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Account Number</th>
                <th>Customer Name</th>
                <th>Account Type</th>
                <th>Available Balance</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {accounts.map((acc) => (
                <tr key={acc._id}>
                  <td style={{ fontFamily: 'monospace', fontWeight: '700' }}>{acc.accountNumber}</td>
                  <td>{acc.customerId?.userId?.name || 'Customer'}</td>
                  <td>{acc.accountType}</td>
                  <td style={{ fontWeight: '700' }}>₹{Number(acc.balance).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</td>
                  <td><StatusBadge status={acc.status} /></td>
                  <td>
                    {acc.status === 'Active' ? (
                      <button onClick={() => handleBlock(acc._id)} className="btn btn-outline-danger" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                        <Lock size={14} /> Freeze Account
                      </button>
                    ) : (
                      <button onClick={() => handleUnblock(acc._id)} className="btn btn-success" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
                        <Unlock size={14} /> Activate Account
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAccounts;
