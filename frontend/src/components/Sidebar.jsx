import React, { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  LayoutDashboard,
  CreditCard,
  Send,
  ArrowDownRight,
  ArrowUpRight,
  Users,
  History,
  Bell,
  User,
  Shield,
  FileText,
  Activity,
  LogOut,
  Building2
} from 'lucide-react';

const Sidebar = () => {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  const isCustomer = user?.role === 'customer';

  return (
    <aside className="sidebar">
      <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ backgroundColor: '#2563eb', padding: '0.5rem', borderRadius: '8px', color: '#ffffff', display: 'flex' }}>
          <Building2 size={22} />
        </div>
        <div>
          <h2 style={{ fontSize: '1.125rem', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            MAHEE BANK
          </h2>
          <span style={{ fontSize: '0.7rem', color: '#94a3b8', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {isCustomer ? 'Online Banking' : user?.role === 'manager' ? 'Manager Console' : 'Admin Console'}
          </span>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '1rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        {isCustomer ? (
          <>
            <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </NavLink>
            <NavLink to="/accounts" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <CreditCard size={18} />
              <span>Accounts</span>
            </NavLink>
            <NavLink to="/transfer" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Send size={18} />
              <span>Transfer Money</span>
            </NavLink>
            <NavLink to="/deposit" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <ArrowDownRight size={18} />
              <span>Deposit</span>
            </NavLink>
            <NavLink to="/withdraw" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <ArrowUpRight size={18} />
              <span>Withdraw</span>
            </NavLink>
            <NavLink to="/beneficiaries" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Users size={18} />
              <span>Beneficiaries</span>
            </NavLink>
            <NavLink to="/transactions" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <History size={18} />
              <span>Transactions</span>
            </NavLink>
            <NavLink to="/notifications" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Bell size={18} />
              <span>Notifications</span>
            </NavLink>
            <NavLink to="/profile" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <User size={18} />
              <span>Profile & Settings</span>
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/admin/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <LayoutDashboard size={18} />
              <span>Admin Dashboard</span>
            </NavLink>
            <NavLink to="/admin/customers" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Users size={18} />
              <span>Customer Management</span>
            </NavLink>
            <NavLink to="/admin/accounts" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <CreditCard size={18} />
              <span>Account Management</span>
            </NavLink>
            <NavLink to="/admin/transactions" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Activity size={18} />
              <span>Transaction Monitor</span>
            </NavLink>
            <NavLink to="/admin/reports" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <FileText size={18} />
              <span>System Reports</span>
            </NavLink>
            <NavLink to="/admin/audit-logs" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <Shield size={18} />
              <span>Audit Logs</span>
            </NavLink>
          </>
        )}
      </nav>

      <div style={{ padding: '1rem 0.75rem', borderTop: '1px solid #1e293b' }}>
        <button
          onClick={handleLogout}
          className="sidebar-link"
          style={{ width: '100%', background: 'none', border: 'none', color: '#ef4444', textAlign: 'left', cursor: 'pointer' }}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>

      <style>{`
        .sidebar-link {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.625rem 0.875rem;
          color: #94a3b8;
          font-size: 0.875rem;
          font-weight: 500;
          border-radius: 6px;
          transition: all 0.15s ease;
          text-decoration: none;
        }
        .sidebar-link:hover {
          background-color: #1e293b;
          color: #ffffff;
        }
        .sidebar-link.active {
          background-color: #2563eb;
          color: #ffffff;
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
