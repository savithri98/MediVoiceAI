import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import AdminDashboard from './pages/AdminDashboard';
import AdminLogin from './pages/AdminLogin';
import './index.css';

function App() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(() => localStorage.getItem('medivoice_admin') === 'true');

  const handleAdminLogin = () => setIsAdminLoggedIn(true);
  const handleAdminLogout = () => {
    localStorage.removeItem('medivoice_admin');
    setIsAdminLoggedIn(false);
  };

  return (
    <Router>
      <div className="min-h-screen bg-background text-slate-900">
        <Header isAdmin={isAdminLoggedIn} onLogout={handleAdminLogout} />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin/*" element={
              isAdminLoggedIn ? <AdminDashboard /> : <AdminLogin onLogin={handleAdminLogin} />
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;

