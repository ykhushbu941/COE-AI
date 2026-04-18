import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Binary, Database, Atom, Globe, CheckCircle2, ChevronRight, Send } from 'lucide-react';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('academic');
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });
  const [formStatus, setFormStatus] = useState(null);
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('submitting');
    
    // Simulate a network request without needing a backend
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', organization: '', message: '' });
    }, 1500);
  };

  return (
    <>
      <div className="bg-blobs">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>
      <div className="grid-overlay"></div>

      {/* Hero Section */}
      <header className="hero container">
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
        >
          <motion.span variants={fadeInUp} className="badge">Vision 2026</motion.span>
          <motion.h1 variants={fadeInUp}>Centre of Excellence in Artificial Intelligence</motion.h1>
          <motion.p variants={fadeInUp}>To drive innovation and smart solutions using AI and advanced technologies, creating significant impact on the economy, industry, and society.</motion.p>
          <motion.div variants={fadeInUp} className="hero-btns" style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
            <a href="#about" className="btn-primary">Explore Our Vision <ChevronRight size={20} /></a>
            <a href="#join" className="btn-primary" style={{ background: 'transparent', border: '1px solid var(--glass-highlight)' }}>Join CoE</a>
          </motion.div>
        </motion.div>
      </header>

      {/* Why AI Section */}
      <motion.section 
        id="why" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="section-header">
          <h2>Why AI, Why Now?</h2>
          <p>Industry demands and national pushes are transforming the landscape of education and technology.</p>
        </motion.div>
        <div className="pillars-grid">
          <motion.div variants={fadeInUp} className="glass-card">
            <Globe className="pillar-icon" />
            <h3>Global Demand</h3>
            <p>AI is creating millions of new roles in automation, digital transformation, and data science. Being AI-ready is no longer optional.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="glass-card">
            <Database className="pillar-icon" />
            <h3>Digital India</h3>
            <p>Aligning with India's national push for AI adoption and tech-driven growth to become a global leader in innovation.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="glass-card">
            <Lightbulb className="pillar-icon" />
            <h3>The Opportunity</h3>
            <p>Bridging the skill gap and industry-academia disconnect through structured research and focused training.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* What is CoE Section */}
      <motion.section 
        id="about" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="section-header">
          <h2>What is an AI CoE?</h2>
          <p>A central hub where research meets real-world application.</p>
        </motion.div>
        <div className="pillars-grid">
          <motion.div variants={fadeInUp} className="glass-card">
            <div className="pillar-icon"><Atom size={32} /></div>
            <h3>Education</h3>
            <p>Upskilling students and faculty with the latest AI frameworks and methodologies.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="glass-card">
            <div className="pillar-icon"><Binary size={32} /></div>
            <h3>Research</h3>
            <p>Driving innovation through publications, patents, and groundbreaking AI experiments.</p>
          </motion.div>
          <motion.div variants={fadeInUp} className="glass-card">
            <div className="pillar-icon"><Lightbulb size={32} /></div>
            <h3>Innovation</h3>
            <p>Collaborating with industry partners on live projects and startup incubation.</p>
          </motion.div>
        </div>
      </motion.section>

      {/* Core Objectives */}
      <motion.section 
        id="objectives" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="section-header">
          <h2>Core Objectives</h2>
          <p>Direct impact on student careers and university prestige.</p>
        </div>
        <div className="glass-card">
          <div className="objectives-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {[
              "Develop AI-driven smart solutions addressing real-world challenges",
              "Foster research and innovation in AI, ML, and related technologies",
              "Collaborate with industry leaders to implement AI-based solutions",
              "Promote skill development by training students and professionals"
            ].map((obj, i) => (
              <motion.div 
                key={i} 
                className="obj-item" 
                style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}
                whileHover={{ scale: 1.05, color: '#c084fc' }}
              >
                <CheckCircle2 color="var(--accent)" size={24} style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '1.1rem' }}>{obj}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Focus Areas */}
      <motion.section 
        id="focus" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="section-header">
          <h2>Key Focus Areas</h2>
          <p>Specialization in high-impact AI domains.</p>
        </motion.div>
        <motion.div variants={fadeInUp} className="focus-grid">
          {[
            { name: "Artificial Intelligence", icon: <Atom size={28} /> },
            { name: "Machine Learning", icon: <Binary size={28} /> },
            { name: "Deep Learning", icon: <Database size={28} /> },
            { name: "Natural Language Processing", icon: <Globe size={28} /> },
            { name: "Computer Vision", icon: <Lightbulb size={28} /> },
            { name: "Reinforcement Learning", icon: <Atom size={28} /> }
          ].map((area, i) => (
            <motion.div 
              key={i} 
              className="focus-tag"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div style={{ color: 'var(--accent)' }}>{area.icon}</div>
              {area.name}
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* Activities & Deliverables */}
      <motion.section 
        id="activities" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={staggerContainer}
      >
        <motion.div variants={fadeInUp} className="section-header">
          <h2>Activities & Deliverables</h2>
          <p>Practical implementation through multiple channels.</p>
        </motion.div>
        <motion.div variants={fadeInUp} className="tabs-nav">
          {['academic', 'research', 'industry', 'students'].map(tab => (
            <button 
              key={tab}
              className={`tab-btn ${activeTab === tab ? 'active' : ''}`} 
              onClick={() => setActiveTab(tab)}
              style={{ textTransform: 'capitalize' }}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {activeTab === 'academic' && (
            <div className="tab-content active" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 800px)', justifyContent: 'center' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Programs & Certifications</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Specialized training programs with CDAC Noida</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Faculty Development (e.g. AWS Cloud Practitioner)</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Extensive Big Data Analytics workshops</li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 'research' && (
            <div className="tab-content active" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 800px)', justifyContent: 'center' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Projects & Outputs</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Joint projects with IIT-Guwahati (Drone Tech)</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Edited Book Series published bi-annually</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Research Focus in ML, NLP, and Computer Vision</li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 'industry' && (
            <div className="tab-content active" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 800px)', justifyContent: 'center' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Partnerships</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Placements and Innovation Projects with Samatrix</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Collaborations with CDAC Noida, ICT Academy</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>AzureDevDay & Cloud Native workshops</li>
                </ul>
              </div>
            </div>
          )}
          {activeTab === 'students' && (
            <div className="tab-content active" style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 800px)', justifyContent: 'center' }}>
              <div className="glass-card">
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--accent)' }}>Engagement</h3>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '1.1rem' }}>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Hack KRMU - The Ultimate Innovation Odyssey</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>6-Week Summer Internships in ML & Big Data</li>
                  <li><CheckCircle2 size={18} style={{ display: 'inline', marginRight: '10px', color: 'var(--primary)' }}/>Opportunity to work in IIT Guwahati Labs</li>
                </ul>
              </div>
            </div>
          )}
        </motion.div>
      </motion.section>

      {/* Inquiries */}
      <motion.section 
        id="join" 
        className="container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeInUp}
      >
        <div className="section-header">
          <h2>Join the CoE Initiative</h2>
          <p>Collaborate, research, or study with us. Submit your inquiry below.</p>
        </div>
        <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto', borderTop: '4px solid var(--primary)' }}>
          <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <input 
                className="input-field"
                type="text" 
                name="name" 
                placeholder="Your Name" 
                required
                value={formData.name}
                onChange={handleInputChange}
              />
              <input 
                className="input-field"
                type="email" 
                name="email" 
                placeholder="Your Email" 
                required
                value={formData.email}
                onChange={handleInputChange}
              />
            </div>
            <input 
              className="input-field"
              type="text" 
              name="organization" 
              placeholder="Organization / University" 
              value={formData.organization}
              onChange={handleInputChange}
            />
            <textarea 
              className="input-field"
              name="message" 
              placeholder="How would you like to collaborate?" 
              required
              rows="5"
              value={formData.message}
              onChange={handleInputChange}
            ></textarea>
            
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '1rem' }} disabled={formStatus === 'submitting'}>
              {formStatus === 'submitting' ? 'Submitting...' : <><Send size={20} /> Send Inquiry</>}
            </button>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: formStatus ? 1 : 0 }}>
              {formStatus === 'success' && <p style={{ color: 'var(--accent)', textAlign: 'center', marginTop: '1rem', fontWeight: '500' }}>Thank you! Your inquiry has been received.</p>}
              {formStatus === 'error' && <p style={{ color: '#ef4444', textAlign: 'center', marginTop: '1rem' }}>An error occurred.</p>}
            </motion.div>
          </form>
        </div>
      </motion.section>

      <footer className="container" style={{ padding: '4rem 0', textAlign: 'center', borderTop: '1px solid var(--glass-border)', marginTop: '6rem' }}>
        <p style={{ color: 'var(--text-dim)' }}>&copy; 2026 K.R. Mangalam University | Centre of Excellence in Artificial Intelligence.</p>
      </footer>
    </>
  );
}

export default App;
