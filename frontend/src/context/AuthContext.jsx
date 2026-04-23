import { createContext, useState, useEffect, useContext } from 'react';
import { login as authLogin, logout as authLogout, register as authRegister } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const data = await authLogin(email, password);
    setToken(data.token);
    localStorage.setItem('token', data.token);
    
    const userData = data.user || { email, role: 'CUSTOMER' }; 
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const register = async (userData) => {
    const data = await authRegister(userData);
    // Registration also returns a token and user, so auto-login
    setToken(data.token);
    localStorage.setItem('token', data.token);
    
    const userInfo = data.user || { email: userData.email, role: userData.role || 'CUSTOMER' }; 
    setUser(userInfo);
    localStorage.setItem('user', JSON.stringify(userInfo));
    return data;
  };

  const logout = () => {
    authLogout();
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    login,
    logout,
    register,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'ADMIN'
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
