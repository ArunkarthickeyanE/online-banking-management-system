import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';

const AdminAuditLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchWithToken('/admin/audit-logs').then((res) => {
      if (res.logs) setLogs(res.logs);
    });
  }, []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>System Audit Logs</h1>
        <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Immutable security audit log tracking user logins, transactions, and admin operations</p>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Action</th>
                <th>Description</th>
                <th>User / Trigger</th>
                <th>IP Address</th>
                <th>Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log) => (
                <tr key={log._id}>
                  <td>
                    <span className="badge badge-info">{log.action}</span>
                  </td>
                  <td style={{ fontWeight: '500', color: '#0f172a' }}>{log.description}</td>
                  <td>{log.userId?.name || 'System / Anonymous'} ({log.userId?.role || 'user'})</td>
                  <td style={{ fontFamily: 'monospace' }}>{log.ipAddress || '127.0.0.1'}</td>
                  <td style={{ fontSize: '0.8125rem', color: '#64748b' }}>{new Date(log.timestamp).toLocaleString('en-IN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminAuditLogs;
