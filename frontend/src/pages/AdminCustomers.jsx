import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { Lock, Unlock, Eye } from 'lucide-react';

const AdminCustomers = () => {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadCustomers();
  }, []);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const res = await fetchWithToken('/admin/customers');
      if (res.customers) {
        setCustomers(res.customers);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBlockCustomer = async (id) => {
    try {
      const res = await fetchWithToken(`/admin/customers/${id}/block`, { method: 'PUT' });
      if (res.success) {
        loadCustomers();
      }
    } catch (err) {
      alert(err.message || 'Block failed');
    }
  };

  const handleUnblockCustomer = async (id) => {
    try {
      const res = await fetchWithToken(`/admin/customers/${id}/unblock`, { method: 'PUT' });
      if (res.success) {
        loadCustomers();
      }
    } catch (err) {
      alert(err.message || 'Unblock failed');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Admin Customer Management</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Monitor customer identity profiles and enforce access control status</p>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Account Numbers</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c._id}>
                  <td style={{ fontWeight: '600', fontFamily: 'monospace' }}>{c.customerId}</td>
                  <td style={{ fontWeight: '600', color: '#0f172a' }}>{c.userId?.name || 'Customer'}</td>
                  <td>{c.userId?.email}</td>
                  <td>{c.userId?.phone}</td>
                  <td style={{ fontFamily: 'monospace' }}>{c.accountNumbers?.join(', ')}</td>
                  <td>
                    <StatusBadge status={c.status} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {c.status === 'Active' ? (
                        <button
                          onClick={() => handleBlockCustomer(c._id)}
                          className="btn btn-outline-danger"
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        >
                          <Lock size={14} /> Block
                        </button>
                      ) : (
                        <button
                          onClick={() => handleUnblockCustomer(c._id)}
                          className="btn btn-success"
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        >
                          <Unlock size={14} /> Unblock
                        </button>
                      )}
                    </div>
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

export default AdminCustomers;
