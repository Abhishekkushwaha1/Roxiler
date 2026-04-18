import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ChangePassword from './pages/ChangePassword';
import AdminDashboard from './pages/AdminDashboard';
import UserStores from './pages/UserStores';
import StoreOwnerDashboard from './pages/StoreOwnerDashboard';
import './App.css';

function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 220);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="app-shell">
          <Navbar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/change-password"
                element={
                  <PrivateRoute allowedRoles={['admin', 'user', 'store_owner']}>
                    <ChangePassword />
                  </PrivateRoute>
                }
              />

              <Route
                path="/admin"
                element={
                  <PrivateRoute allowedRoles={['admin']}>
                    <AdminDashboard />
                  </PrivateRoute>
                }
              />

              <Route
                path="/stores"
                element={
                  <PrivateRoute allowedRoles={['user']}>
                    <UserStores />
                  </PrivateRoute>
                }
              />

              <Route
                path="/my-stores"
                element={
                  <PrivateRoute allowedRoles={['store_owner']}>
                    <StoreOwnerDashboard />
                  </PrivateRoute>
                }
              />

              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
          <Footer />
          <CookieConsent />
          {showScrollTop && (
            <button
              type="button"
              className="global-scroll-top-btn"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              title="Go to top"
            >
              ↑
            </button>
          )}
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
