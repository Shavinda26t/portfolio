import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '../data/projectData';

const Skills = () => {
  return (
    <section id="skills" className="container">
      <h2 className="section-title">Technical <span className="gradient-text">Powerhouse</span></h2>
      <p className="subtitle">Categorized skills acquired through rigorous project work and academic excellence.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {skills.map((skillGroup, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass glass-hover"
            style={{ padding: '2.5rem' }}
          >
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--accent-cyan)' }}>
              {skillGroup.category}
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {skillGroup.items.map((skill, i) => (
                <span key={i} style={{ 
                  padding: '0.4rem 1rem', 
                  background: 'rgba(255, 255, 255, 0.05)', 
                  borderRadius: '0.5rem', 
                  fontSize: '0.875rem',
                  border: '1px solid var(--border)'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
