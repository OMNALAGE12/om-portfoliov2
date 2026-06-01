import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const s = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : 'translateY(28px)',
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
  });

  return (
    <section id="home" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '120px 5vw 80px', maxWidth: 1200, margin: '0 auto' }}>

      {/* Status pill */}
      <div style={{ ...s(0), marginBottom: 48 }}>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '7px 16px', borderRadius: 999,
          border: '1px solid rgba(168,200,154,0.3)',
          background: 'rgba(168,200,154,0.06)',
          fontSize: 12.5, fontWeight: 500, color: 'var(--green)',
          letterSpacing: '0.04em',
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 2s infinite' }} />
          Available for AWS Data Engineering Roles
        </span>
      </div>

      {/* Main headline */}
      <div style={s(0.08)}>
        <h1 style={{
          fontFamily: 'var(--serif)',
          fontSize: 'clamp(52px, 8vw, 110px)',
          lineHeight: 0.92, letterSpacing: '-0.04em',
          fontWeight: 400, marginBottom: 32,
          color: 'var(--text)',
        }}>
          <span style={{ display: 'block' }}>Om</span>
          <span style={{ display: 'block', color: 'var(--accent)', fontStyle: 'italic' }}>Nalage</span>
        </h1>
      </div>

      {/* Two-col layout */}
      <div style={{ ...s(0.16), display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'end', marginBottom: 56 }} className="hero-grid">
        <p style={{ color: 'var(--muted)', fontSize: 17, lineHeight: 1.75, maxWidth: 520 }}>
          AWS Data Engineer with <span style={{ color: 'var(--text)', fontWeight: 500 }}>3 years</span> of expertise in architecting scalable data solutions. Specialising in ETL pipelines, real-time data processing, and healthcare analytics on AWS cloud.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-end' }} className="hero-right">
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {['AWS Glue','PySpark','Lambda','Redshift','Athena','EMR'].map(t => (
              <span key={t} style={{
                padding: '6px 13px', borderRadius: 6, fontSize: 12.5, fontWeight: 500,
                border: '1px solid var(--border)', color: 'var(--muted)',
                background: 'var(--card)',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* CTA row */}
      <div style={{ ...s(0.24), display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
        <a href="#projects" style={btnGlow}>View My Work →</a>
        <a href="mailto:nalageom1212@gmail.com" style={btnGhost}>Get in Touch</a>
        <a href="/resume.pdf" download style={btnGhost}>Resume ↓</a>
      </div>

      {/* Bottom stat bar */}
      <div style={{ ...s(0.32), marginTop: 80, paddingTop: 40, borderTop: '1px solid var(--border)', display: 'flex', gap: 48, flexWrap: 'wrap' }}>
        {[
          { val: '3+', label: 'Years Experience' },
          { val: '2', label: 'Major Projects' },
          { val: '15+', label: 'AWS Services' },
          { val: 'Pune', label: 'India · Remote Open' },
        ].map(s => (
          <div key={s.label}>
            <div style={{ fontFamily: 'var(--serif)', fontSize: 36, color: 'var(--accent)', letterSpacing: '-0.03em', lineHeight: 1 }}>{s.val}</div>
            <div style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 6, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{s.label}</div>
          </div>
        ))}
      </div>

      <style>{`
        @media(max-width:768px){
          .hero-grid{ grid-template-columns:1fr!important; gap:24px!important; }
          .hero-right{ align-items:flex-start!important; }
        }
      `}</style>
    </section>
  );
}

const btnGlow = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '13px 24px', borderRadius: 10, fontWeight: 600,
  fontSize: 14.5, textDecoration: 'none',
  background: 'var(--accent)', color: '#0a0a0a',
  fontFamily: 'var(--sans)',
};
const btnGhost = {
  display: 'inline-flex', alignItems: 'center', gap: 8,
  padding: '13px 24px', borderRadius: 10, fontWeight: 500,
  fontSize: 14.5, textDecoration: 'none',
  border: '1px solid var(--border)', color: 'var(--muted)',
  background: 'transparent', fontFamily: 'var(--sans)',
};
