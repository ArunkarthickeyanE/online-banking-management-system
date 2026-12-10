import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import StatusBadge from '../components/StatusBadge';
import { Plus, Trash2, Building, UserCheck } from 'lucide-react';

const Beneficiaries = () => {
  const [beneficiaries, setBeneficiaries] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    accountNumber: '',
    bankName: '',
    ifscCode: '',
    nickname: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadBeneficiaries();
  }, []);

  const loadBeneficiaries = async () => {
    try {
      const res = await fetchWithToken('/beneficiaries');
      if (res.beneficiaries) {
        setBeneficiaries(res.beneficiaries);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await fetchWithToken('/beneficiaries', {
        method: 'POST',
        body: JSON.stringify(formData)
      });

      if (res.success) {
        setShowAddModal(false);
        setFormData({ name: '', accountNumber: '', bankName: '', ifscCode: '', nickname: '' });
        loadBeneficiaries();
      }
    } catch (err) {
      setError(err.message || 'Failed to add beneficiary');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this beneficiary?')) return;

    try {
      const res = await fetchWithToken(`/beneficiaries/${id}`, { method: 'DELETE' });
      if (res.success) {
        loadBeneficiaries();
      }
    } catch (err) {
      alert(err.message || 'Failed to remove beneficiary');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Beneficiary Management</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Manage saved payees for quick and secure fund transfers</p>
        </div>
        <button onClick={() => setShowAddModal(true)} className="btn btn-primary">
          <Plus size={18} /> Add Beneficiary
        </button>
      </div>

      <div className="card">
        {beneficiaries.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748b' }}>
            <UserCheck size={48} style={{ color: '#cbd5e1', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#0f172a' }}>No Beneficiaries Added</h3>
            <p style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>Add payees to make fast transfers without entering details every time.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Beneficiary Name</th>
                  <th>Nickname</th>
                  <th>Account Number</th>
                  <th>Bank Name</th>
                  <th>IFSC Code</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {beneficiaries.map((b) => (
                  <tr key={b._id}>
                    <td style={{ fontWeight: '600', color: '#0f172a' }}>{b.name}</td>
                    <td>{b.nickname || b.name}</td>
                    <td style={{ fontFamily: 'monospace', fontWeight: '600' }}>{b.accountNumber}</td>
                    <td>{b.bankName}</td>
                    <td style={{ fontFamily: 'monospace' }}>{b.ifscCode}</td>
                    <td>
                      <StatusBadge status={b.status} />
                    </td>
                    <td>
                      <button
                        onClick={() => handleDelete(b._id)}
                        className="btn btn-outline-danger"
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        title="Delete Beneficiary"
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem' }}>
              Add New Beneficiary
            </h3>

            {error && <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.5rem', borderRadius: '6px', fontSize: '0.8125rem', marginBottom: '1rem' }}>{error}</div>}

            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label className="form-label">Full Payee Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Sarah Smith"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Account Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. 100089012345"
                  value={formData.accountNumber}
                  onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Bank Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Mahee Bank / HDFC Bank"
                  value={formData.bankName}
                  onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">IFSC Code</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. MAHE000100"
                  value={formData.ifscCode}
                  onChange={(e) => setFormData({ ...formData, ifscCode: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Nickname (Optional)</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Sister / Landlord"
                  value={formData.nickname}
                  onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowAddModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? 'Adding...' : 'Save Beneficiary'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Beneficiaries;
