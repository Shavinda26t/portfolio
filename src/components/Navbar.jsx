import React from 'react';

const Navbar = () => {
  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '80px',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid var(--border)',
      background: 'rgba(11, 14, 20, 0.8)',
      backdropFilter: 'blur(10px)'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 800,
          background: 'var(--accent-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          cursor: 'pointer'
        }}>
          SHAVINDA.
        </div>
        
        <ul style={{
          display: 'flex',
          gap: '2.5rem',
          fontSize: '0.9rem',
          fontWeight: 500,
          color: 'var(--text-muted)'
        }}>
          <li><a href="#about" className="nav-link">About</a></li>
          <li><a href="#skills" className="nav-link">Skills</a></li>
          <li><a href="#projects" className="nav-link">Projects</a></li>
          <li><a href="#contact" className="nav-link" style={{ 
            padding: '0.5rem 1rem', 
            borderRadius: '0.5rem', 
            border: '1px solid var(--accent-cyan)',
            color: 'white'
          }}>Hire Me</a></li>
        </ul>
      </div>
      <style>{`
        .nav-link:hover {
          color: var(--accent-cyan);
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
