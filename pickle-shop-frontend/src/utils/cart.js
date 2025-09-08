import React, { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/api';
import { useAuth } from './auth';
const CartContext = createContext(); export const useCart = () => useContext(CartContext);
export function CartProvider({ children }){
  const { user } = useAuth(); const [items, setItems] = useState([]);
  useEffect(()=>{ const local = JSON.parse(localStorage.getItem('cart') || '[]'); if (!user) { setItems(local); return; } api.get('/cart').then(r=>setItems(r.data)).catch(()=>setItems(local)); }, [user]);
  useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(items)); }, [items]);
  const addToCart = async (product, qty=1) => { if (user) { const r = await api.post('/cart', { productId: product._id, qty }); setItems(r.data); } else { const idx = items.findIndex(i => i.product._id === product._id); let copy = [...items]; if (idx >= 0) copy[idx].qty += qty; else copy.push({ product, qty }); setItems(copy); } };
  const updateQty = async (productId, qty) => { if (user) { const r = await api.put(`/cart/${productId}`, { qty }); setItems(r.data); } else { setItems(items.map(it => it.product._id === productId ? { ...it, qty } : it)); } };
  const removeItem = async (productId) => { if (user) { const r = await api.delete(`/cart/${productId}`); setItems(r.data); } else { setItems(items.filter(it => it.product._id !== productId)); } };
  return <CartContext.Provider value={{ items, addToCart, updateQty, removeItem }}>{children}</CartContext.Provider>;
}
