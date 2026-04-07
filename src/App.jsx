import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import JobPortal from './pages/JobPortal';
import PrepHub from './pages/PrepHub';
import PrepModuleDetail from './pages/PrepModuleDetail';
import TestSimulator from './pages/TestSimulator';
import { AuthProvider } from './context/AuthContext';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-shell">
          <Navbar />
          <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<JobPortal />} />
            <Route path="/prep" element={<PrepHub />} />
            <Route path="/prep/:moduleId" element={<PrepModuleDetail />} />
            <Route path="/test/:moduleId" element={<TestSimulator />} />
            {/* Catch-all route to redirect back to home if needed */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <footer className="footer-container">
          <div className="container">
            <div className="footer-content">
              <div className="footer-logo">Career<span>Search</span></div>
              <p>&copy; 2026 CareerSearch. All rights reserved.</p>
              <div className="footer-links">
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Contact Us</a>
              </div>
            </div>
          </div>
        </footer>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
