import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Bell, Search, User, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ unreadCount = 0 }) => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '300px' }}>
        <div style={{ position: 'relative', width: '100%' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
          <input
            type="text"
            placeholder="Search transactions, accounts..."
            className="form-control"
            style={{ paddingLeft: '32px', height: '36px', fontSize: '0.8125rem' }}
          />
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {user?.role === 'customer' && (
          <button
            onClick={() => navigate('/notifications')}
            style={{ position: 'relative', background: 'none', border: 'none', color: '#334155', cursor: 'pointer' }}
            title="Notifications"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-4px',
                  right: '-4px',
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                  borderRadius: '50%',
                  width: '16px',
                  height: '16px',
                  fontSize: '10px',
                  fontWeight: '700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>
        )}

        <div
          onClick={() => navigate(user?.role !== 'customer' ? '/admin/reports' : '/profile')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', cursor: 'pointer' }}
        >
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: user?.role === 'admin' ? '#0f172a' : user?.role === 'manager' ? '#0369a1' : '#2563eb',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              fontSize: '0.875rem'
            }}
          >
            {user?.role !== 'customer' ? <ShieldCheck size={18} /> : user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <div style={{ fontSize: '0.875rem', fontWeight: '600', color: '#0f172a', lineHeight: '1.2' }}>
              {user?.name || 'User'}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
              {user?.role === 'admin' ? 'Super Administrator' : user?.role === 'manager' ? (user?.department || 'Bank Manager') : `ID: ${user?.customerId || 'CUST'}`}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
