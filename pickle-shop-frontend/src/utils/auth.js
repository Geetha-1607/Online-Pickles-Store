import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/api';
const AuthContext = createContext(); export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  useEffect(()=>{ const token = localStorage.getItem('token'); if (token) api.get('/auth/me').then(r=>setUser(r.data)).catch(()=>setUser(null)); }, []);
  const login = async (email, password) => { const r = await api.post('/auth/login', { email, password }); localStorage.setItem('token', r.data.token); setUser(r.data.user); };
  const signup = async (name, email, password) => { const r = await api.post('/auth/signup', { name, email, password }); localStorage.setItem('token', r.data.token); setUser(r.data.user); };
  const logout = () => { localStorage.removeItem('token'); setUser(null); };
  return <AuthContext.Provider value={{ user, login, signup, logout }}>{children}</AuthContext.Provider>;
}
