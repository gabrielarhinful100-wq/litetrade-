import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Wallet, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Volume2, 
  VolumeX,
  Moon,
  Sun
} from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface NavbarProps {
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isAuthenticated, setIsAuthenticated, isDarkMode, toggleTheme }) => {
  const location = useLocation();
  const { isMuted, toggleMute, playSfx } = useSound();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { name: 'Markets', path: '/markets', icon: <TrendingUp size={18} /> },
    { name: 'Trade', path: '/trade', icon: <LayoutDashboard size={18} /> },
    { name: 'Wallet', path: '/wallet', icon: <Wallet size={18} /> },
  ];

  const handleLogout = () => {
    playSfx('click');
    setIsAuthenticated(false);
  };

  const linkClass = (path: string) => 
    `flex items-center gap-2 text-sm font-medium transition-colors hover:text-gold ${
      location.pathname === path ? 'text-gold' : 'text-slate-600 dark:text-slate-400'
    }`;

  return (
    <nav className="fixed top-0 left-0 w-full h-16 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group" onClick={() => playSfx('click')}>
          <div className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center shadow-lg shadow-gold/20">
            <TrendingUp className="text-slate-950" size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight hidden sm:block">
            GLOBAL<span className="text-gold">FOREX</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={linkClass(link.path)}
              onClick={() => playSfx('click')}
            >
              {link.icon}
              {link.name}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Sound Toggle */}
          <button
            onClick={() => { playSfx('click'); toggleMute(); }}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={() => { playSfx('click'); toggleTheme(); }}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500"
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <Link to="/admin" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-slate-500">
                <Settings size={18} />
              </Link>
              <button
                onClick={handleLogout}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-sm font-bold transition-transform active:scale-95"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium hover:text-gold"
                onClick={() => playSfx('click')}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-gold text-slate-950 text-sm font-bold shadow-lg shadow-gold/20 hover:brightness-110 active:scale-95 transition-all"
                onClick={() => playSfx('click')}
              >
                Register
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 w-full bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 md:hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="flex items-center gap-3 text-lg p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    playSfx('click');
                  }}
                >
                  {link.icon}
                  {link.name}
                </Link>
              ))}
              {isAuthenticated && (
                 <button
                 onClick={handleLogout}
                 className="flex items-center gap-3 text-lg p-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10"
               >
                 <LogOut size={18} />
                 Logout
               </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;