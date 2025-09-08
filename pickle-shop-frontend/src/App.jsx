import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Signup from './pages/Signup.jsx';
import Products from './pages/Products.jsx';
import Cart from './pages/Cart.jsx';
import { AuthProvider } from './utils/auth.js';
import { CartProvider } from './utils/cart.js';
export default function App(){
  return (
    <AuthProvider>
      <CartProvider>
        <div className="nav"><div style={{fontWeight:700}}>Pickle Shop</div><div><Link to="/">Products</Link> <Link to="/cart">Cart</Link> <Link to="/login">Login</Link> <Link to="/signup">Signup</Link></div></div>
        <div className="container"><Routes><Route path='/' element={<Products/>} /><Route path='/cart' element={<Cart/>} /><Route path='/login' element={<Login/>} /><Route path='/signup' element={<Signup/>} /></Routes></div>
      </CartProvider>
    </AuthProvider>
  );
}
