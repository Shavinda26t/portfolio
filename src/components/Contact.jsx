import React from 'react';
import { Mail, Code2, Globe, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="container">
      <div className="glass" style={{
        padding: '5rem',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '4rem',
        alignItems: 'center',
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid var(--border)'
      }}>
        <div>
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Let's <span className="gradient-text">Connect</span>.</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', marginBottom: '3rem' }}>
            I am currently seeking software engineering internship opportunities starting [Month, Year]. 
            If you have a project that needs a data-driven approach, let's talk.
          </p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {[
              { icon: <Mail size={24} />, label: 'Email', value: 'savindatennakoon@gmail.com', link: 'mailto:savindatennakoon@gmail.com' },
              { icon: <Globe size={24} />, label: 'LinkedIn', value: 'shavinda-thennakoon', link: 'https://www.linkedin.com/in/shavinda-thennakoon-04b592284' },
              { icon: <Code2 size={24} />, label: 'GitHub', value: 'Shavinda26t', link: 'https://github.com/Shavinda26t' }
            ].map((contact, i) => (
              <a key={i} href={contact.link} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)' }}>
                <div className="glass" style={{ padding: '0.75rem', color: 'var(--accent-cyan)' }}>{contact.icon}</div>
                <div>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{contact.label}</p>
                  <p style={{ fontWeight: 600 }}>{contact.value}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem' }}>Name</label>
              <input type="text" placeholder="John Doe" style={{
                padding: '0.8rem 1.2rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border)',
                borderRadius: '0.5rem', color: 'white', width: '100%'
              }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontSize: '0.875rem' }}>Email</label>
              <input type="email" placeholder="john@example.com" style={{
                padding: '0.8rem 1.2rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border)',
                borderRadius: '0.5rem', color: 'white', width: '100%'
              }} />
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontSize: '0.875rem' }}>Message</label>
            <textarea placeholder="Your message here..." rows={5} style={{
              padding: '0.8rem 1.2rem', background: 'rgba(255, 255, 255, 0.05)', border: '1px solid var(--border)',
              borderRadius: '0.5rem', color: 'white', width: '100%', resize: 'none'
            }} />
          </div>
          <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '1rem' }}>
            Send Message <Send size={20} />
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
