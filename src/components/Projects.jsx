import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/projectData';
import { Code2, ExternalLink, X, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="container">
      <h2 className="section-title">Selected <span className="gradient-text">Masterpieces</span></h2>
      <p className="subtitle">A showcase of end-to-end applications, mobile solutions, and intelligent systems.</p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', 
        gap: '2.5rem' 
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass glass-hover"
            style={{ 
              overflow: 'hidden', 
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column'
            }}
            onClick={() => setSelectedProject(project)}
          >
            <div style={{ 
              height: '8px', 
              width: '100%', 
              background: index % 2 === 0 ? 'var(--accent-cyan)' : 'var(--accent-purple)' 
            }} />
            <div style={{ padding: '2.5rem' }}>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
                {project.stack.slice(0, 3).map((s, i) => (
                  <span key={i} style={{ fontSize: '0.75rem', opacity: 0.6 }}>#{s}</span>
                ))}
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{project.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', minHeight: '4.5rem' }}>
                {project.shortDesc}
              </p>
              <div style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '0.5rem', 
                color: 'var(--accent-cyan)', 
                fontWeight: 600,
                fontSize: '0.9rem' 
              }}>
                View Case Study <ChevronRight size={18} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'rgba(11, 14, 20, 0.95)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '2rem'
            }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass"
              style={{
                maxWidth: '900px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                padding: '4rem',
                position: 'relative'
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedProject(null)}
                style={{ 
                  position: 'absolute', top: '2rem', right: '2rem', 
                  background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' 
                }}
              >
                <X size={32} />
              </button>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                <div>
                  <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{selectedProject.title}</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                    {selectedProject.stack.map((s, i) => (
                      <span key={i} style={{ 
                        padding: '0.3rem 0.8rem', background: 'rgba(255, 255, 255, 0.05)', 
                        borderRadius: '0.4rem', fontSize: '0.8rem', border: '1px solid var(--border)'
                      }}>{s}</span>
                    ))}
                  </div>
                  <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
                    {selectedProject.description}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--accent-cyan)', marginBottom: '1rem', textTransform: 'uppercase' }}>Key Features</h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {selectedProject.features.map((f, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.95rem' }}>
                          <ChevronRight size={18} color="var(--accent-cyan)" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--accent-purple)', marginBottom: '1rem', textTransform: 'uppercase' }}>Challenges & Solutions</h4>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{selectedProject.challenges}</p>
                    <h4 style={{ color: 'var(--accent-cyan)', margin: '1.5rem 0 1rem', textTransform: 'uppercase' }}>Outcomes</h4>
                    <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{selectedProject.outcomes}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem' }}>
                  <a href={selectedProject.githubLink} className="btn btn-primary">
                    <Code2 size={20} /> View Source
                  </a>
                  {selectedProject.figmaLink !== '#' && (
                    <a href={selectedProject.figmaLink} className="btn btn-outline">
                      <ExternalLink size={20} /> View Designs
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
