import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import HomePage from './pages/HomePage';
import ProductListPage from './pages/ProductListPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrderHistoryPage from './pages/OrderHistoryPage';

import CheckoutPage from './pages/CheckoutPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductListPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected User Routes */}
            <Route element={<ProtectedRoute />}>
              <Route path="/orders" element={<OrderHistoryPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute adminOnly={true} />}>
              <Route path="/admin" element={<div className="p-20 text-center font-bold text-3xl">Admin Dashboard (Coming Soon)</div>} />
            </Route>
          </Routes>
        </main>
        
        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="container mx-auto px-4 text-center">
            <p className="font-bold text-gray-900 mb-2">🎨 Apparel Artisan</p>
            <p className="text-gray-500 text-sm">© 2026 Apparel Artisan. All rights reserved.</p>
            <p className="text-xs text-gray-400 mt-4">Handcrafted using React, Tailwind CSS, Node.js & MongoDB</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
