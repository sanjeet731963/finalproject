import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Devices from './components/Devices';
import Goals from './components/Goals';
import AdminPanel from './components/AdminPanel';
import { UserRole } from './types.js';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';

const ProtectedLayout = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  // For demo purposes, we can toggle role, but ideally it comes from user
  const [currentRole, setCurrentRole] = useState(user?.role || UserRole.CONSUMER);

  // Update role if user changes (e.g. re-login)
  React.useEffect(() => {
    if (user?.role) setCurrentRole(user.role);
  }, [user]);

  const handleRoleToggle = () => {
    if (currentRole === UserRole.CONSUMER) setCurrentRole(UserRole.ADMIN);
    else setCurrentRole(UserRole.CONSUMER);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'devices': return <Devices />;
      case 'goals': return <Goals />;
      case 'admin': return <AdminPanel />;
      default: return <Dashboard />;
    }
  };

  if (!user) {
    // Show a loading state to avoid flash if checking auth
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar - Persistent Navigation */}
      <Sidebar
        currentRole={currentRole}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onLogout={logout}
      />

      {/* Main Content Area */}
      <main className="flex-1 ml-64 p-8">
        {/* Top Navbar */}
        <div className="max-w-7xl mx-auto flex justify-end items-center mb-8 gap-6">
          <div className="flex items-center gap-4">
            <button
              onClick={handleRoleToggle}
              className="text-xs font-bold px-4 py-2 bg-white border border-slate-200 rounded-full hover:bg-slate-50 transition-colors shadow-sm text-slate-600 flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              Toggle View Mode (Demo: {currentRole})
            </button>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white shadow-lg cursor-pointer hover:scale-105 transition-transform">
              <span className="font-bold">{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Page Content */}
        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Persistent Global Floating Alert (Demo Notification) */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white border-l-4 border-blue-600 shadow-2xl p-4 rounded-xl max-w-sm flex gap-4 animate-bounce-short">
          <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Smart Suggestion</h4>
            <p className="text-xs text-slate-500 leading-tight mt-1">
              Consumption is 15% higher than usual this hour. Check your kitchen faucet!
            </p>
          </div>
          <button className="text-slate-300 hover:text-slate-600 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-short {
          animation: bounce-short 3s ease-in-out infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
      `}</style>
    </div>
  );
}

const App = () => {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/about" element={<About />} />
          <Route path="/" element={<ProtectedLayout />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
};

export default App;
