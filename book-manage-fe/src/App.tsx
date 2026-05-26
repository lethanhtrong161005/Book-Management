import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Layout } from 'antd';
import AppHeader from './components/AppHeader';
import CartDrawer from './components/CartDrawer';
import BookListPage from './pages/BookListPage';
import BookDetailPage from './pages/BookDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import PaymentPage from './pages/PaymentPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import OrderDetailPage from './pages/OrderDetailPage';

const { Content, Footer } = Layout;

const App: React.FC = () => {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <Layout style={{ minHeight: '100vh', background: '#0a0a1a' }}>
      <AppHeader />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <Content style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<BookListPage />} />
          <Route path="/books/:id" element={<BookDetailPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment/:orderId" element={<PaymentPage />} />
          <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
          <Route path="/orders/:orderId" element={<OrderDetailPage />} />
        </Routes>
      </Content>
      <Footer
        style={{
          textAlign: 'center',
          background: 'transparent',
          color: 'rgba(255,255,255,0.3)',
          borderTop: '1px solid rgba(255,255,255,0.06)',
          padding: '16px 50px',
        }}
      >
        BookStore © 2026 — Bookstore Order Management System
      </Footer>
    </Layout>
  );
};

export default App;
