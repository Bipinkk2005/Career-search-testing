import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Code, Terminal, MessageCircle, ChevronRight, CheckCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const PREP_MODULES = [
  { 
    id: 'aptitude', 
    title: 'Aptitude Round', 
    icon: <Brain className="prep-icon" size={32} />, 
    color: '#58a6ff',
    desc: 'Master quantitative, logical, and verbal reasoning skills.',
    topics: ['Number Systems', 'Percentages', 'Logical Deduction', 'Syllogisms']
  },
  { 
    id: 'dsa', 
    title: 'DSA Preparation', 
    icon: <Code className="prep-icon" size={32} />, 
    color: '#3fb950',
    desc: 'Comprehensive data structures and algorithms practice.',
    topics: ['Arrays & Strings', 'Linked Lists', 'Trees & Graphs', 'Dynamic Programming']
  },
  { 
    id: 'technical', 
    title: 'Technical Round', 
    icon: <Terminal className="prep-icon" size={32} />, 
    color: '#d29922',
    desc: 'Ace domain-specific technical interviews.',
    topics: ['OS & Networking', 'System Design', 'DBMS', 'Web Concepts']
  },
  { 
    id: 'hr', 
    title: 'HR Round', 
    icon: <MessageCircle className="prep-icon" size={32} />, 
    color: '#bc8cff',
    desc: 'Prepare for behavioral questions and cultural fit assessments.',
    topics: ['Tell me about yourself', 'Strengths & Weaknesses', 'Situational Questions', 'Salary Negotiation']
  }
];

const PrepHub = () => {
  return (
    <div className="page-container section-padding">
      <div className="container">
        <header className="page-header text-center">
          <h1 className="section-title">Preparation <span>Hub</span></h1>
          <p className="section-subtitle">Comprehensive resources to help you crack any interview with confidence.</p>
        </header>

        <div className="prep-banner glass-card">
          <div className="banner-content">
            <h2>Track Your Progress</h2>
            <p>You have completed 0 of 4 preparation rounds. Keep going!</p>
            <div className="progress-bar-base">
              <div className="progress-filled" style={{ width: '0%' }}></div>
            </div>
          </div>
          <img src="/images/prep_modules.png" alt="Preparation" className="banner-img" />
        </div>

        <div className="prep-grid">
          {PREP_MODULES.map((module, index) => (
            <motion.div 
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="glass-card prep-module-card"
            >
              <div className="module-header">
                <div className="icon-box" style={{ background: `${module.color}22`, color: module.color }}>
                  {module.icon}
                </div>
                <h3>{module.title}</h3>
              </div>
              <p className="module-desc">{module.desc}</p>
              
              <ul className="module-topics">
                {module.topics.map(topic => (
                  <li key={topic}><CheckCircle size={14} style={{ color: module.color }} /> {topic}</li>
                ))}
              </ul>

              <NavLink to={`/prep/${module.id}`} className="start-btn" style={{ borderColor: module.color, color: module.color }}>
                Start Practice <ChevronRight size={16} />
              </NavLink>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrepHub;
