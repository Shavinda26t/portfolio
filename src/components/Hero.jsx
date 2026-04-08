import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Code, Database, Smartphone, FileDown } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Orbs */}
      <div style={{
        position: 'absolute',
        top: '20%',
        right: '-10%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(0, 245, 255, 0.1) 0%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: -1
      }} />
      <div style={{
        position: 'absolute',
        bottom: '10%',
        left: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(188, 19, 254, 0.1) 0%, transparent 70%)',
        filter: 'blur(80px)',
        zIndex: -1
      }} />

      <div className="container">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span style={{ 
              padding: '0.5rem 1.25rem', 
              background: 'rgba(0, 245, 255, 0.1)', 
              color: 'var(--accent-cyan)', 
              borderRadius: '2rem', 
              fontSize: '0.875rem', 
              fontWeight: 600,
              border: '1px solid rgba(0, 245, 255, 0.2)'
            }}>
              Available for Internships
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', lineHeight: 1.1, maxWidth: '900px' }}
          >
            I'm <span className="gradient-text">Shavinda Thennakoon</span> <br />
            Software Engineer & <br />
            <span className="gradient-text">Data Science Specialist</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="subtitle"
            style={{ margin: '0', textAlign: 'left', maxWidth: '600px' }}
          >
            IT Undergraduate crafting intelligent systems, seamless mobile experiences, 
            and data-driven architectures that solve real-world challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={{ display: 'flex', gap: '1rem', marginTop: '1rem', flexWrap: 'wrap' }}
          >
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={20} />
            </a>
            <a href="/shavinda thennakoon.pdf" download="Shavinda_Thennakoon_CV.pdf" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              Download CV <FileDown size={20} />
            </a>
            <a href="#contact" className="btn" style={{ 
              background: 'rgba(255, 255, 255, 0.05)', 
              border: '1px solid var(--border)',
              padding: '0.8rem 1.5rem',
              borderRadius: '0.5rem',
              color: 'white'
            }}>
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            style={{ display: 'flex', gap: '3rem', marginTop: '4rem', color: 'var(--text-muted)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Code size={24} color="var(--accent-cyan)" />
              <span>Full-Stack</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Smartphone size={24} color="var(--accent-purple)" />
              <span>Mobile Dev</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Database size={24} color="var(--accent-cyan)" />
              <span>Data Science</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
