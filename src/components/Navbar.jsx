import React, { useState, useEffect } from 'react';

const links = ['About','Experience','Projects','Skills','Education','Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '0 5vw', height: 64,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      background: scrolled ? 'rgba(10,10,10,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all 0.4s ease',
    }}>
      <a href="#" style={{ textDecoration: 'none' }}>
        <span style={{
          fontFamily: 'var(--serif)', fontSize: 20, letterSpacing: '-0.02em',
          color: 'var(--accent)',
        }}>Om.</span>
      </a>

      {/* Desktop */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="nav-desktop">
        {links.map(l => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            padding: '7px 14px', borderRadius: 8,
            color: 'var(--muted)', fontSize: 13.5, fontWeight: 400,
            textDecoration: 'none', transition: '0.2s',
            letterSpacing: '0.01em',
          }}
          onMouseEnter={e => { e.target.style.color = 'var(--text)'; e.target.style.background = 'rgba(255,255,255,0.05)'; }}
          onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.background = 'transparent'; }}
          >{l}</a>
        ))}
        <a href="/resume.pdf" download style={{
          marginLeft: 8, padding: '8px 18px', borderRadius: 8,
          background: 'var(--accent)', color: '#0a0a0a',
          fontWeight: 600, fontSize: 13, textDecoration: 'none',
          transition: '0.2s', letterSpacing: '0.01em',
        }}
        onMouseEnter={e => { e.target.style.background = 'var(--accent2)'; }}
        onMouseLeave={e => { e.target.style.background = 'var(--accent)'; }}
        >Resume ↓</a>
      </div>

      {/* Mobile */}
      <button onClick={() => setOpen(!open)} className="nav-mobile-btn" style={{
        display: 'none', background: 'none', border: '1px solid var(--border)',
        color: 'var(--text)', width: 36, height: 36, borderRadius: 8,
        fontSize: 18, cursor: 'pointer', alignItems: 'center', justifyContent: 'center',
      }}>{open ? '✕' : '☰'}</button>

      {open && (
        <div style={{
          position: 'absolute', top: 64, left: 0, right: 0,
          background: 'rgba(10,10,10,0.98)', backdropFilter: 'blur(20px)',
          borderBottom: '1px solid var(--border)',
          padding: '16px 5vw 24px', display: 'flex', flexDirection: 'column', gap: 2,
        }}>
          {links.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} style={{
              padding: '13px 0', color: 'var(--muted)', textDecoration: 'none',
              fontSize: 16, borderBottom: '1px solid var(--border2)',
            }}>{l}</a>
          ))}
          <a href="/resume.pdf" download style={{
            marginTop: 14, padding: '13px 20px', borderRadius: 10,
            background: 'var(--accent)', color: '#0a0a0a',
            fontWeight: 600, textDecoration: 'none', textAlign: 'center',
          }}>Download Resume ↓</a>
        </div>
      )}

      <style>{`
        @media(max-width:768px){
          .nav-desktop{display:none!important;}
          .nav-mobile-btn{display:flex!important;}
        }
      `}</style>
    </nav>
  );
}
