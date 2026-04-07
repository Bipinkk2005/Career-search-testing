import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SignInModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in both fields.');
      return;
    }
    const success = login(email, password);
    if (success) {
      setError('');
      onClose(); // Close modal on successful login
    } else {
      setError('Invalid credentials.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="modal-content"
            style={{ maxWidth: '400px' }}
          >
            <button className="close-modal-btn" onClick={onClose}>
              <X size={20} />
            </button>
            
            <h2 className="modal-title">Welcome Back</h2>
            <p className="modal-subtitle">Sign in to track your prep progress</p>

            {error && <div className="error-message" style={{ color: '#ff7b72', marginBottom: '16px', fontSize: '0.9rem' }}>{error}</div>}

            <form onSubmit={handleSubmit} className="application-form">
              <div className="form-group">
                <label>Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={18} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-secondary)' }} />
                  <input 
                    type="email" 
                    placeholder="you@example.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Password</label>
                <div style={{ position: 'relative' }}>
                  <Lock size={18} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-secondary)' }} />
                  <input 
                    type="password" 
                    placeholder="••••••••" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full mt-2">Sign In</button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SignInModal;
