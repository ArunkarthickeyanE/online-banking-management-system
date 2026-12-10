import React, { useState, useEffect } from 'react';
import fetchWithToken from '../services/api';
import { Bell, CheckCheck, ShieldAlert, DollarSign, Info } from 'lucide-react';

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    try {
      setLoading(true);
      const res = await fetchWithToken('/notifications');
      if (res.notifications) {
        setNotifications(res.notifications);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      const res = await fetchWithToken('/notifications/read-all', { method: 'PUT' });
      if (res.success) {
        setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      const res = await fetchWithToken(`/notifications/${id}/read`, { method: 'PUT' });
      if (res.success) {
        setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, isRead: true } : n)));
      }
    } catch (err) {
      console.error(err);
    }
  };

  const getIcon = (type) => {
    switch (type) {
      case 'TRANSACTION':
        return <DollarSign size={20} color="#10b981" />;
      case 'SECURITY':
        return <ShieldAlert size={20} color="#ef4444" />;
      default:
        return <Info size={20} color="#2563eb" />;
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#0f172a' }}>Notifications</h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b' }}>Account alerts, transaction receipts, and security updates</p>
        </div>
        <button onClick={handleMarkAllRead} className="btn btn-secondary">
          <CheckCheck size={16} /> Mark All as Read
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {notifications.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748b' }}>
            <Bell size={48} style={{ color: '#cbd5e1', marginBottom: '1rem' }} />
            <h3>No Notifications Found</h3>
          </div>
        ) : (
          notifications.map((notif) => (
            <div
              key={notif._id}
              className="card"
              onClick={() => !notif.isRead && handleMarkRead(notif._id)}
              style={{
                display: 'flex',
                gap: '1rem',
                alignItems: 'flex-start',
                cursor: notif.isRead ? 'default' : 'pointer',
                backgroundColor: notif.isRead ? '#ffffff' : '#f0f9ff',
                borderLeft: `4px solid ${notif.isRead ? '#e2e8f0' : '#2563eb'}`
              }}
            >
              <div style={{ padding: '0.5rem', backgroundColor: '#f1f5f9', borderRadius: '8px' }}>
                {getIcon(notif.type)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: '600', color: '#0f172a' }}>{notif.title}</h4>
                  <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                    {new Date(notif.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <p style={{ fontSize: '0.875rem', color: '#475569', marginTop: '0.25rem' }}>{notif.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;
