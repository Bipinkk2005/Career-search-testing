import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, PlayCircle, FileText, CheckCircle, Brain, Code, Terminal, MessageCircle } from 'lucide-react';

const moduleData = {
  aptitude: {
    title: 'Aptitude Round Preparation',
    icon: <Brain size={40} color="#58a6ff" />,
    color: '#58a6ff',
    desc: 'Master quantitative, logical, and verbal reasoning skills. Strong aptitude is often the first filtering criteria for top tech companies.',
    sections: [
      {
        title: 'Quantitative Ability',
        lessons: ['Number Systems', 'Time & Work', 'Probability & Combinatorics', 'Percentages & Ratios'],
      },
      {
        title: 'Logical Reasoning',
        lessons: ['Blood Relations', 'Syllogisms', 'Data Sufficiency', 'Seating Arrangements'],
      }
    ],
    resources: [
      { type: 'video', title: 'Top 50 Quant Questions for FAANG' },
      { type: 'doc', title: 'Ultimate Formula Cheat Sheet' },
      { type: 'quiz', title: 'Mock Aptitude Test #1' }
    ]
  },
  dsa: {
    title: 'Data Structures & Algorithms',
    icon: <Code size={40} color="#3fb950" />,
    color: '#3fb950',
    desc: 'Comprehensive DSA practice to easily pass coding rounds. Focus on pattern recognition and optimal time complexity.',
    sections: [
      {
        title: 'Core Data Structures',
        lessons: ['Arrays & Hashing', 'Two Pointers & Sliding Window', 'Linked Lists', 'Trees & Tries'],
      },
      {
        title: 'Advanced Algorithms',
        lessons: ['Backtracking', 'Graphs (BFS/DFS)', 'Dynamic Programming', 'Greedy Algorithms'],
      }
    ],
    resources: [
      { type: 'video', title: 'Dynamic Programming Masterclass' },
      { type: 'doc', title: 'Blind 75 Curated List' },
      { type: 'quiz', title: 'Weekly Coding Contest Simulation' }
    ]
  },
  technical: {
    title: 'Technical Round',
    icon: <Terminal size={40} color="#d29922" />,
    color: '#d29922',
    desc: 'Ace domain-specific technical interviews. Revise core computer science fundamentals and system design.',
    sections: [
      {
        title: 'CS Fundamentals',
        lessons: ['Operating Systems', 'Computer Networks', 'Database Management (DBMS)', 'Object-Oriented Programming'],
      },
      {
        title: 'System Design',
        lessons: ['Client-Server Architecture', 'Load Balancing & Caching', 'Microservices vs Monoliths', 'Database Sharding'],
      }
    ],
    resources: [
      { type: 'video', title: 'System Design Primer' },
      { type: 'doc', title: 'OS & DBMS Fast-Track Notes' },
      { type: 'quiz', title: 'Core CS Mock Interview Questions' }
    ]
  },
  hr: {
    title: 'HR & Behavioral Round',
    icon: <MessageCircle size={40} color="#bc8cff" />,
    color: '#bc8cff',
    desc: 'Prepare for behavioral questions and cultural fit assessments. Learn the STAR method to structure your responses.',
    sections: [
      {
        title: 'Behavioral Questions',
        lessons: ['Tell me about yourself', 'Handling Conflict', 'Biggest Strengths & Weaknesses', 'Where do you see yourself in 5 years?'],
      },
      {
        title: 'Professional Skills',
        lessons: ['Resume Walkthrough', 'Salary Negotiation Tactics', 'Asking the Right Questions', 'Post-Interview Follow-Up'],
      }
    ],
    resources: [
      { type: 'video', title: 'Mastering the STAR Method' },
      { type: 'doc', title: 'Top 30 HR Questions & Answers' },
      { type: 'quiz', title: 'Cultural Fit Assessment Simulator' }
    ]
  }
};

import { useAuth } from '../context/AuthContext';

const PrepModuleDetail = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const data = moduleData[moduleId];

  if (!data) {
    return (
      <div className="section-padding container text-center">
        <h2>Module Not Found</h2>
        <button onClick={() => navigate('/prep')} className="btn-primary mt-4">Back to Prep Hub</button>
      </div>
    );
  }

  const handleStartTest = () => {
    if (isAuthenticated) {
      navigate(`/test/${moduleId}`);
    } else {
      alert("Please Sign In first to take the mock test.");
    }
  };

  return (
    <div className="page-container section-padding">
      <div className="container">
        
        <button onClick={() => navigate('/prep')} className="back-btn mb-4">
          <ArrowLeft size={18} /> Back to Prep Hub
        </button>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="module-detail-header glass-card"
          style={{ borderTop: `4px solid ${data.color}` }}
        >
          <div className="header-icon-box" style={{ background: `${data.color}22` }}>
            {data.icon}
          </div>
          <div>
            <h1 className="module-title">{data.title}</h1>
            <p className="module-subtitle">{data.desc}</p>
          </div>
        </motion.div>

        <div className="module-content-grid mt-4">
          <div className="syllabus-section">
            <h2 className="section-heading mb-3">Course Syllabus</h2>
            {data.sections.map((sec, idx) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                key={idx} 
                className="syllabus-card glass-card mb-3"
              >
                <h3 className="syllabus-title">{sec.title}</h3>
                <ul className="lesson-list">
                  {sec.lessons.map((lesson, lIdx) => (
                    <li key={lIdx} className="lesson-item">
                      <PlayCircle size={16} style={{ color: data.color }} /> {lesson}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="resources-section">
            <h2 className="section-heading mb-3">Key Resources</h2>
            <div className="glass-card resource-card">
              <ul className="resource-list">
                {data.resources.map((res, idx) => (
                  <motion.li 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    key={idx} 
                    className="resource-item"
                  >
                    {res.type === 'video' ? <PlayCircle size={18} /> : 
                     res.type === 'doc' ? <FileText size={18} /> : <CheckCircle size={18} />}
                    <span>{res.title}</span>
                    <button className="view-btn" style={{ color: data.color }}>View</button>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card mt-3 resume-cta"
            >
              <h3>Ready to Practice?</h3>
              <p>Take our comprehensive mock test to evaluate your readiness for this round.</p>
              <button 
                onClick={handleStartTest}
                className="btn-primary w-full mt-2" 
                style={{ background: `linear-gradient(135deg, ${data.color}, #1f6feb)`}}
              >
                Start Mock Test
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrepModuleDetail;
