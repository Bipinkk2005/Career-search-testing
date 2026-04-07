import React from 'react';
import { NavLink } from 'react-router-dom';
import { Briefcase, BookOpen, User, Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import SignInModal from './SignInModal';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [theme, setTheme] = React.useState('dark');

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const [isSignInOpen, setIsSignInOpen] = React.useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const navItems = [
    { name: 'Home', path: '/', icon: <User size={18} /> },
    { name: 'CareerSearch', path: '/jobs', icon: <Briefcase size={18} /> },
    { name: 'Preparation', path: '/prep', icon: <BookOpen size={18} /> },
  ];

  return (
    <nav className="glass-nav">
      <div className="container nav-content">
        <NavLink to="/" className="logo">
          Career<span>Search</span>
        </NavLink>

        <div className="desktop-nav">
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path} 
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {item.icon}
              {item.name}
            </NavLink>
          ))}
          
          <button className="theme-toggle-btn" onClick={toggleTheme}>
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          {isAuthenticated ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>Hi, {user.name}</span>
              <button className="btn-secondary-large" style={{ padding: '6px 12px', fontSize: '0.85rem' }} onClick={logout}>Logout</button>
            </div>
          ) : (
            <button className="btn-primary" onClick={() => setIsSignInOpen(true)}>Sign In</button>
          )}
        </div>

        <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-nav"
          >
            {navItems.map((item) => (
              <NavLink 
                key={item.name} 
                to={item.path} 
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => (isActive ? 'active' : '')}
              >
                {item.icon}
                {item.name}
              </NavLink>
            ))}
            <div className="mobile-actions">
              <button className="theme-toggle-btn mobile-toggle" onClick={toggleTheme}>
                {theme === 'dark' ? <><Sun size={20} /> Light Mode</> : <><Moon size={20} /> Dark Mode</>}
              </button>
              {isAuthenticated ? (
                <button className="btn-primary w-full" onClick={logout}>Logout ({user.name})</button>
              ) : (
                <button className="btn-primary w-full" onClick={() => { setIsSignInOpen(true); setIsOpen(false); }}>Sign In</button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SignInModal isOpen={isSignInOpen} onClose={() => setIsSignInOpen(false)} />
    </nav>
  );
};

export default Navbar;
