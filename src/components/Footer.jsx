import React from 'react';

const Footer = () => {
  return (
    <footer style={{ 
      padding: '4rem 0', 
      borderTop: '1px solid var(--border)', 
      marginTop: '4rem',
      textAlign: 'center'
    }}>
      <div className="container">
        <div style={{
          fontSize: '1.25rem',
          fontWeight: 800,
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '1.5rem'
        }}>
          PORTFOLIO.
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          &copy; {new Date().getFullYear()} Designed & Developed with 💻 and ☕ by Shavinda Thennakoon.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
          <a href="#about" className="nav-link">About</a>
          <a href="#skills" className="nav-link">Skills</a>
          <a href="#projects" className="nav-link">Projects</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
