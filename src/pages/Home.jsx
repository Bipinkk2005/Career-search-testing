import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight, Laptop, BookOpen, Target, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-content"
          >
            <span className="badge">Your Career Journey Starts Here</span>
            <h1 className="hero-title">Prepare, Apply, and <br/><span>Succeed</span> in your Career.</h1>
            <p className="hero-subtitle">
              Master the skills required for top tech jobs with our curated preparation modules and find your dream role in our comprehensive job portal.
            </p>
            <div className="hero-actions">
              <NavLink to="/jobs" className="btn-primary-large">
                Find Jobs <BriefcaseIcon />
              </NavLink>
              <NavLink to="/prep" className="btn-secondary-large">
                Start Preparing <ArrowRight />
              </NavLink>
            </div>
          </motion.div>
        </div>
        <div className="hero-image-container">
          <img src="/images/hero.png" alt="Career Journey" className="hero-main-img" />
        </div>
      </section>

      {/* Features Section */}
      <section className="features section-padding">
        <div className="container">
          <div className="features-grid">
            <FeatureCard 
              icon={<Laptop className="feature-icon blue" />}
              title="Job Portal"
              description="Browse thousands of job listings across major tech companies with advanced filtering."
              link="/jobs"
            />
            <FeatureCard 
              icon={<BookOpen className="feature-icon green" />}
              title="Preparation Hub"
              description="Aptitude, DSA, Technical, and HR round resources designed by industry experts."
              link="/prep"
            />
            <FeatureCard 
              icon={<Target className="feature-icon gold" />}
              title="Mock Tests"
              description="Real-world interview simulation for better confidence and performance."
              link="/prep"
            />
            <FeatureCard 
              icon={<Users className="feature-icon purple" />}
              title="Community Support"
              description="Connect with peers and mentors to share experiences and get guidance."
              link="/"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, link }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="glass-card feature-card"
  >
    <div className="feature-header">
      {icon}
      <h3>{title}</h3>
    </div>
    <p>{description}</p>
    <NavLink to={link} className="feature-link">
      Learn More <ChevronRight size={16} />
    </NavLink>
  </motion.div>
);

const BriefcaseIcon = () => (
  <svg style={{ marginLeft: '8px' }} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
);

export default Home;
