'use client';
import React, { createContext, useContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Try to restore from cookie/localStorage
    const token = Cookies.get('authToken') || localStorage.getItem('authToken');
    const username = localStorage.getItem('authUser');
    if (token && username) {
      setUser({ username, token });
    }
    setLoading(false);
  }, []);

  const login = ({ username, token, remember }) => {
    setUser({ username, token });
    // persist
    if (remember) {
      Cookies.set('authToken', token, { expires: 7 });
      localStorage.setItem('authUser', username);
      localStorage.setItem('authToken', token);
    } else {
      // session-only
      Cookies.set('authToken', token);
      sessionStorage.setItem('authUser', username);
      sessionStorage.setItem('authToken', token);
    }
  };

  const logout = () => {
    setUser(null);
    Cookies.remove('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authUser');
    sessionStorage.removeItem('authToken');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
