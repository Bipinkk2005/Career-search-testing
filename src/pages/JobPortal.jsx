import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, IndianRupee, Filter, ExternalLink, Briefcase, X } from 'lucide-react';
import emailjs from '@emailjs/browser';

const JOBS_DATA = [
  { id: 1, title: 'Senior Frontend Developer', company: 'TechNova', location: 'Remote', salary: '₹25L - ₹35L', type: 'Full-time', tags: ['React', 'TypeScript', 'Tailwind'] },
  { id: 2, title: 'Backend Engineer', company: 'DataStream', location: 'New York, NY', salary: '₹30L - ₹45L', type: 'Full-time', tags: ['Node.js', 'PostgreSQL', 'AWS'] },
  { id: 3, title: 'UI/UX Designer', company: 'CreativePulse', location: 'San Francisco, CA', salary: '₹20L - ₹28L', type: 'Contract', tags: ['Figma', 'Adobe XD', 'Prototyping'] },
  { id: 4, title: 'Product Manager', company: 'InnovateIO', location: 'Remote', salary: '₹35L - ₹50L', type: 'Full-time', tags: ['Agile', 'Scrum', 'Product Strategy'] },
  { id: 5, title: 'Full Stack Developer', company: 'WebScale', location: 'Austin, TX', salary: '₹22L - ₹32L', type: 'Full-time', tags: ['React', 'Python', 'Django'] },
  { id: 6, title: 'DevOps Engineer', company: 'CloudOps', location: 'Remote', salary: '₹28L - ₹40L', type: 'Full-time', tags: ['Docker', 'Kubernetes', 'CI/CD'] },
];

const JobPortal = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const formRef = useRef();

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setSubmitSuccess(false);
  };

  const closeApplyModal = () => {
    setSelectedJob(null);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Replace these with your actual EmailJS credentials
    const serviceId = 'YOUR_SERVICE_ID';
    const templateId = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';

    emailjs.sendForm(serviceId, templateId, formRef.current, {
      publicKey: publicKey,
    })
    .then(
      () => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setTimeout(() => {
          closeApplyModal();
        }, 3000);
      },
      (error) => {
        setIsSubmitting(false);
        alert('Failed to send application: ' + error.text);
      },
    );
  };

  const filteredJobs = JOBS_DATA.filter(job => 
    job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container section-padding">
      <div className="container">
        <header className="page-header">
          <h1 className="section-title">Career<span>Search</span></h1>
          <p className="section-subtitle">Find the perfect role that matches your skills and aspirations.</p>
        </header>

        <div className="search-bar-container glass-card">
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              placeholder="Search by role or company..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-primary">Search Jobs</button>
        </div>

        <div className="jobs-layout">
          <aside className="filters-sidebar glass-card desktop-only">
            <h3>Filters</h3>
            <div className="filter-group">
              <label>Job Type</label>
              <div className="checkbox-group">
                <label><input type="checkbox" defaultChecked /> Full-time</label>
                <label><input type="checkbox" /> Contract</label>
                <label><input type="checkbox" /> Part-time</label>
              </div>
            </div>
            <div className="filter-group">
              <label>Experience Level</label>
              <select>
                <option>All Levels</option>
                <option>Junior</option>
                <option>Mid-level</option>
                <option>Senior</option>
              </select>
            </div>
          </aside>

          <main className="jobs-list">
            <div className="jobs-count">
              Showing {filteredJobs.length} jobs
            </div>
            {filteredJobs.map((job) => (
              <motion.div 
                key={job.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                whileHover={{ scale: 1.01 }}
                className="glass-card job-card"
              >
                <div className="job-card-header">
                  <div className="company-logo-placeholder">
                    {job.company.charAt(0)}
                  </div>
                  <div className="job-info">
                    <h3>{job.title}</h3>
                    <p className="company-name">{job.company}</p>
                  </div>
                  <button className="apply-btn" onClick={() => handleApplyClick(job)}>Apply <ExternalLink size={14} /></button>
                </div>
                
                <div className="job-details">
                  <div className="detail-item"><MapPin size={16} /> {job.location}</div>
                  <div className="detail-item"><IndianRupee size={16} /> {job.salary}</div>
                  <div className="detail-item"><Briefcase size={16} /> {job.type}</div>
                </div>

                <div className="job-tags">
                  {job.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </motion.div>
            ))}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {selectedJob && (
          <div className="modal-overlay" onClick={closeApplyModal}>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="modal-content glass-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="close-modal-btn" onClick={closeApplyModal}>
                <X size={20} />
              </button>
              
              {submitSuccess ? (
                <div className="success-message text-center">
                  <h3 style={{ color: 'var(--accent-teal)', marginBottom: '1rem' }}>Application Submitted Successfully! 🎉</h3>
                  <p>A confirmation email has been sent. We will review your application for the <strong>{selectedJob.title}</strong> role and get back to you soon.</p>
                </div>
              ) : (
                <>
                  <h2 className="modal-title">Apply for {selectedJob.title}</h2>
                  <p className="modal-subtitle">at {selectedJob.company}</p>
                  
                  <form ref={formRef} onSubmit={sendEmail} className="application-form">
                    {/* Hidden inputs to pass dynamic job data to EmailJS */}
                    <input type="hidden" name="job_title" value={selectedJob.title} />
                    <input type="hidden" name="company_name" value={selectedJob.company} />
                    
                    <div className="form-group">
                      <label>Full Name</label>
                      <input type="text" name="user_name" required placeholder="John Doe" />
                    </div>
                    
                    <div className="form-group">
                      <label>Email Address</label>
                      <input type="email" name="user_email" required placeholder="john@example.com" />
                    </div>
                    
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input type="tel" name="user_phone" required placeholder="+91 9876543210" />
                    </div>

                    <div className="form-group">
                      <label>Resume Link / Portfolio</label>
                      <input type="url" name="user_resume_link" required placeholder="https://github.com/johndoe or Drive link" />
                    </div>
                    
                    <div className="form-group">
                      <label>Cover Letter</label>
                      <textarea name="message" rows="4" required placeholder="Why are you a good fit for this role?"></textarea>
                    </div>
                    
                    <button type="submit" className="btn-primary w-full" disabled={isSubmitting}>
                      {isSubmitting ? 'Sending Application...' : 'Submit Application'}
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default JobPortal;
