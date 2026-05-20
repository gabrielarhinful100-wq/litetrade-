import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Markets from './pages/Markets';
import Wallet from './pages/Wallet';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import LandingPage from './pages/LandingPage';

import { SoundProvider } from './context/SoundContext';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);

  useEffect(() => {
    const savedAuth = localStorage.getItem('forex_auth');
    if (savedAuth === 'true') setIsAuthenticated(true);
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') setIsDarkMode(false);
  }, []);

  const toggleAuth = (val: boolean) => {
    setIsAuthenticated(val);
    localStorage.setItem('forex_auth', String(val));
  };

  const toggleTheme = () => {
    const newVal = !isDarkMode;
    setIsDarkMode(newVal);
    localStorage.setItem('theme', newVal ? 'dark' : 'light');
  };

  return (
    <SoundProvider>
      <div className={`${isDarkMode ? 'dark bg-[#020617] text-white' : 'bg-white text-slate-900'} min-h-screen transition-colors duration-300 font-sans`}>
        <Router>
          <Navbar 
            isAuthenticated={isAuthenticated} 
            setIsAuthenticated={toggleAuth} 
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
          />
          <main className="pt-16">
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/trade" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/markets" element={<Markets />} />
                <Route path="/wallet" element={isAuthenticated ? <Wallet /> : <Navigate to="/login" />} />
                <Route path="/admin" element={isAuthenticated ? <Admin /> : <Navigate to="/login" />} />
                <Route path="/login" element={!isAuthenticated ? <Auth type="login" setAuth={toggleAuth} /> : <Navigate to="/trade" />} />
                <Route path="/register" element={!isAuthenticated ? <Auth type="register" setAuth={toggleAuth} /> : <Navigate to="/trade" />} />
              </Routes>
            </AnimatePresence>
          </main>
          <Toaster position="bottom-right" richColors />
        </Router>
      </div>
    </SoundProvider>
  );
};

export default App;