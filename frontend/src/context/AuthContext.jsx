import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('bank_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('bank_token') || '');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('bank_token', token);
    } else {
      localStorage.removeItem('bank_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('bank_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('bank_user');
    }
  }, [user]);

  const loginUser = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
  };

  const logoutUser = () => {
    setUser(null);
    setToken('');
    localStorage.removeItem('bank_user');
    localStorage.removeItem('bank_token');
  };

  return (
    <AuthContext.Provider value={{ user, token, setUser, loginUser, logoutUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  );
};
