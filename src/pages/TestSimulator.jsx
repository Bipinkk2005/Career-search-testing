import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, CheckCircle, XCircle, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const MOCK_QUESTIONS = {
  aptitude: [
    {
      q: "If 20% of a number is 50, what is 80% of the number?",
      options: ["100", "200", "250", "400"],
      answer: 1 // index 1: "200"
    },
    {
      q: "A train running at the speed of 60 km/hr crosses a pole in 9 seconds. What is the length of the train?",
      options: ["120 metres", "180 metres", "324 metres", "150 metres"],
      answer: 3
    },
    {
      q: "Pointing to a photograph, a man said, 'I have no brother or sister but that man's father is my father's son.' Whose photograph was it?",
      options: ["His own", "His son's", "His father's", "His nephew's"],
      answer: 1 // His son's
    }
  ],
  dsa: [
    {
      q: "Which data structure is primarily used for implementing Breadth-First Search (BFS) in a graph?",
      options: ["Stack", "Queue", "Priority Queue", "Hash Table"],
      answer: 1
    },
    {
      q: "What is the worst-case time complexity of QuickSort?",
      options: ["O(N log N)", "O(N)", "O(N^2)", "O(log N)"],
      answer: 2
    },
    {
      q: "Which algorithms approach is generally used for the '0/1 Knapsack problem'?",
      options: ["Greedy", "Divide and Conquer", "Dynamic Programming", "Backtracking"],
      answer: 2
    }
  ],
  technical: [
    {
      q: "Which of the following is NOT a pillar of Object-Oriented Programming?",
      options: ["Polymorphism", "Encapsulation", "Compilation", "Inheritance"],
      answer: 2
    },
    {
      q: "In OS, what problem does a Mutex primarily solve?",
      options: ["Fragmentation", "Race Conditions", "Deadlock detection", "Paging"],
      answer: 1
    },
    {
      q: "Which SQL command is used to remove all records from a table without logging individual row deletions?",
      options: ["DELETE", "DROP", "TRUNCATE", "REMOVE"],
      answer: 2
    }
  ],
  hr: [
    {
      q: "What does the 'S' in the STAR format for behavioral interviews stand for?",
      options: ["System", "Situation", "Solution", "Skill"],
      answer: 1
    },
    {
      q: "When asked 'What is your greatest weakness?', the best approach is to:",
      options: ["Say you are a perfectionist", "Say you have no weaknesses", "Mention a real skill gap and how you are actively improving it", "Refuse to answer"],
      answer: 2
    },
    {
      q: "If you realize you made a mistake at work, what is the best immediate step?",
      options: ["Hide it", "Blame someone else", "Fix it yourself and tell no one", "Inform your manager and propose a solution"],
      answer: 3
    }
  ]
};

const TestSimulator = () => {
  const { moduleId } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  // Auth protection
  useEffect(() => {
    if (!isAuthenticated) {
      navigate(`/prep/${moduleId}`);
    }
  }, [isAuthenticated, navigate, moduleId]);

  // Timer logic
  useEffect(() => {
    if (isSubmitted || timeLeft <= 0) return;
    const timerId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeLeft, isSubmitted]);

  const questions = MOCK_QUESTIONS[moduleId];

  if (!questions) {
    return <div className="container section-padding text-center">Invalid Test Module</div>;
  }

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSelectOption = (index) => {
    if (isSubmitted) return;
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestionIdx]: index
    }));
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    let score = 0;
    questions.forEach((q, i) => {
      if (selectedAnswers[i] === q.answer) score++;
    });

    return (
      <div className="container section-padding" style={{ maxWidth: '600px' }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card text-center"
        >
          <div style={{ marginBottom: '24px' }}>
            {score === questions.length ? (
              <CheckCircle size={64} style={{ color: '#3fb950', margin: '0 auto' }} />
            ) : (
              <CheckCircle size={64} style={{ color: 'var(--accent-blue)', margin: '0 auto' }} />
            )}
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Test Completed</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
            You scored {score} out of {questions.length}
          </p>
          
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button className="btn-secondary-large" onClick={() => navigate(`/prep/${moduleId}`)}>
               Back to Module
            </button>
            <button className="btn-primary-large" onClick={() => navigate('/prep')}>
               Finish Prep
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  const question = questions[currentQuestionIdx];
  const answeredCount = Object.keys(selectedAnswers).length;

  return (
    <div className="container section-padding" style={{ maxWidth: '800px' }}>
      <div className="test-header glass-card" style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '1.2rem', textTransform: 'capitalize' }}>{moduleId} Mock Test</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Question {currentQuestionIdx + 1} of {questions.length}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: timeLeft < 60 ? '#ff7b72' : 'var(--text-primary)', fontWeight: '600' }}>
          <Clock size={20} />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="progress-bar-base" style={{ marginBottom: '32px' }}>
        <div className="progress-filled" style={{ width: `${(answeredCount / questions.length) * 100}%` }}></div>
      </div>

      <motion.div 
        key={currentQuestionIdx}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="question-container glass-card"
      >
        <h3 style={{ fontSize: '1.3rem', marginBottom: '24px', lineHeight: '1.5' }}>
          {currentQuestionIdx + 1}. {question.q}
        </h3>

        <div className="options-grid" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {question.options.map((opt, idx) => {
            const isSelected = selectedAnswers[currentQuestionIdx] === idx;
            return (
              <div 
                key={idx}
                onClick={() => handleSelectOption(idx)}
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${isSelected ? 'var(--accent-blue)' : 'var(--glass-border)'}`,
                  background: isSelected ? 'rgba(88, 166, 255, 0.1)' : 'var(--bg-secondary)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{
                  width: '20px', height: '20px', borderRadius: '50%',
                  border: `2px solid ${isSelected ? 'var(--accent-blue)' : 'var(--text-secondary)'}`,
                  background: isSelected ? 'var(--accent-blue)' : 'transparent',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {isSelected && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--bg-primary)' }} />}
                </div>
                <span>{opt}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
        <button 
          className="btn-secondary-large" 
          disabled={currentQuestionIdx === 0}
          onClick={() => setCurrentQuestionIdx(prev => prev - 1)}
          style={{ padding: '10px 20px', opacity: currentQuestionIdx === 0 ? 0.5 : 1 }}
        >
          <ArrowLeft size={18} /> Previous
        </button>
        
        {currentQuestionIdx === questions.length - 1 ? (
          <button 
            className="btn-primary-large" 
            style={{ padding: '10px 24px', background: 'linear-gradient(135deg, #3fb950, #2ea043)' }}
            onClick={handleSubmit}
          >
            Submit Test <CheckCircle size={18} style={{ marginLeft: '8px' }} />
          </button>
        ) : (
          <button 
            className="btn-primary-large" 
            style={{ padding: '10px 24px' }}
            onClick={() => setCurrentQuestionIdx(prev => prev + 1)}
          >
            Next <ArrowRight size={18} style={{ marginLeft: '8px' }} />
          </button>
        )}
      </div>
    </div>
  );
};

export default TestSimulator;
