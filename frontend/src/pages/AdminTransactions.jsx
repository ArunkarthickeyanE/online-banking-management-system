import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import TransactionTable from '../components/TransactionTable';

const AdminTransactions = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetchWithToken('/admin/transactions').then((res) => {
      if (res.transactions) setTransactions(res.transactions);
    });
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Transaction Monitoring</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Centralized transaction ledger & fraud surveillance panel</p>
      </div>

      <div className="card">
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
};

export default AdminTransactions;
