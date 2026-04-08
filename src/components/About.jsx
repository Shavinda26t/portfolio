import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="container">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            Driven by curiosity, <br />
            Powered by <span className="gradient-text">Data</span>.
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '2rem' }}>
            I am a dedicated IT undergraduate exploring the intersection of Data Science and Software Engineering. 
            My journey has transitioned from building robust MERN stack applications to developing intuitive 
            mobile experiences that solve real-world problems.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
            With a strong foundation in both frontend design and backend logic, I aim to create software 
            that is not only functional but also impactful. My goal is to leverage data insights to build 
            smarter, more efficient digital products.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass"
          style={{ 
            padding: '3rem', 
            position: 'relative', 
            border: '1px solid var(--accent-cyan)',
            boxShadow: '0 0 20px rgba(0, 245, 255, 0.1)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {[
              { label: 'Specialization', value: 'Data Science' },
              { label: 'Current Study', value: 'IT Undergraduate' },
              { label: 'Focus Area', value: 'Full-Stack & Mobile' },
              { label: 'Design Tools', value: 'Figma & UI/UX' },
            ].map((stat, i) => (
              <div key={i}>
                <p style={{ color: 'var(--accent-cyan)', fontSize: '0.875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  {stat.label}
                </p>
                <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
