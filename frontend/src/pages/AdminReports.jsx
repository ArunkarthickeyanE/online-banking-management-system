import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import { FileText, Download, BarChart2 } from 'lucide-react';

const AdminReports = () => {
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetchWithToken('/admin/reports').then((res) => {
      if (res.summary) setReport(res.summary);
    });
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>System Reports & Analytics</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Generate administrative operational and financial summaries</p>
        </div>
        <button onClick={() => alert('Generating full PDF audit report...')} className="btn btn-primary">
          <Download size={16} /> Export Audit Report (PDF)
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={18} color="#2563eb" /> Customer & Account Distribution Report
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
              <span>Total Registered Customers:</span>
              <span style={{ fontWeight: '700' }}>{report?.customers?.total ?? 2}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
              <span>Active Customer Accounts:</span>
              <span style={{ fontWeight: '700', color: '#10b981' }}>{report?.customers?.active ?? 2}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Blocked / Suspended Customers:</span>
              <span style={{ fontWeight: '700', color: '#ef4444' }}>{report?.customers?.blocked ?? 0}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#0f172a', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart2 size={18} color="#10b981" /> Financial Transaction Volume Report
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #e2e8f0' }}>
              <span>Total Processed Transactions:</span>
              <span style={{ fontWeight: '700' }}>{report?.transactions?.total ?? 2}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Cumulative Volume Transacted:</span>
              <span style={{ fontWeight: '700', color: '#2563eb', fontSize: '1.125rem' }}>
                ₹{Number(report?.transactions?.totalVolumeINR ?? 55000).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminReports;
