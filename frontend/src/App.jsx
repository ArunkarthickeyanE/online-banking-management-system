import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

// Customer Pages
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import AccountDetails from './pages/AccountDetails';
import TransferMoney from './pages/TransferMoney';
import DepositMoney from './pages/DepositMoney';
import WithdrawMoney from './pages/WithdrawMoney';
import Beneficiaries from './pages/Beneficiaries';
import Transactions from './pages/Transactions';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

// Admin Pages
import AdminDashboard from './pages/AdminDashboard';
import AdminCustomers from './pages/AdminCustomers';
import AdminAccounts from './pages/AdminAccounts';
import AdminTransactions from './pages/AdminTransactions';
import AdminReports from './pages/AdminReports';
import AdminAuditLogs from './pages/AdminAuditLogs';

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const isStaff = user.role === 'admin' || user.role === 'manager';
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to={isStaff ? '/admin/dashboard' : '/dashboard'} replace />;
  }

  return children;
};

const MainLayout = ({ children }) => {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar unreadCount={1} />
        <main className="content-area">{children}</main>
      </div>
    </div>
  );
};

const AppRoutes = () => {
  const { user } = useContext(AuthContext);
  const isStaff = user?.role === 'admin' || user?.role === 'manager';

  return (
    <Routes>
      {/* Public Auth Routes */}
      <Route path="/login" element={user ? <Navigate to={isStaff ? '/admin/dashboard' : '/dashboard'} replace /> : <Login />} />
      <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <Register />} />

      {/* Customer Protected Routes */}
      <Route path="/dashboard" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><CustomerDashboard /></MainLayout></ProtectedRoute>} />
      <Route path="/accounts" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><AccountDetails /></MainLayout></ProtectedRoute>} />
      <Route path="/transfer" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><TransferMoney /></MainLayout></ProtectedRoute>} />
      <Route path="/deposit" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><DepositMoney /></MainLayout></ProtectedRoute>} />
      <Route path="/withdraw" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><WithdrawMoney /></MainLayout></ProtectedRoute>} />
      <Route path="/beneficiaries" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><Beneficiaries /></MainLayout></ProtectedRoute>} />
      <Route path="/transactions" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><Transactions /></MainLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><Notifications /></MainLayout></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute allowedRoles={['customer']}><MainLayout><Profile /></MainLayout></ProtectedRoute>} />

      {/* Admin & Manager Protected Routes */}
      <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminDashboard /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/customers" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminCustomers /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/accounts" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminAccounts /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/transactions" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminTransactions /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminReports /></MainLayout></ProtectedRoute>} />
      <Route path="/admin/audit-logs" element={<ProtectedRoute allowedRoles={['admin', 'manager']}><MainLayout><AdminAuditLogs /></MainLayout></ProtectedRoute>} />

      {/* Fallback Redirect */}
      <Route path="*" element={<Navigate to={user ? (isStaff ? '/admin/dashboard' : '/dashboard') : '/login'} replace />} />
    </Routes>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}
