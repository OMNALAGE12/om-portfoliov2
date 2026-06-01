import React from 'react';
import { useInView } from '../hooks/useInView';
import { Label } from './About';

const contacts = [
  { icon: '📞', label: 'Phone', value: '+91 9067156962', href: 'tel:+919067156962' },
  { icon: '✉️', label: 'Email', value: 'nalageom1212@gmail.com', href: 'mailto:nalageom1212@gmail.com' },
  { icon: '🔗', label: 'LinkedIn', value: 'linkedin.com/in/om-nalage2223', href: 'https://www.linkedin.com/in/om-nalage2223' },
  { icon: '📍', label: 'Location', value: 'Pune, Maharashtra, India', href: null },
];

export default function Contact() {
  const [ref, visible] = useInView();
  return (
    <section id="contact" ref={ref} style={{ padding: '120px 5vw', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <Label>Contact</Label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, marginTop: 48, alignItems: 'start' }} className="contact-grid">
          <div>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(36px,4.5vw,64px)', fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1.05, marginBottom: 24 }}>
              Let's build<br />something<br /><em style={{ color: 'var(--accent)' }}>great.</em>
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.75, marginBottom: 36, maxWidth: 420 }}>
              Open to full-time AWS Data Engineering roles, contract work, and consulting. Based in Pune — open to remote opportunities.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href="mailto:nalageom1212@gmail.com" style={{
                padding: '13px 24px', borderRadius: 10, fontWeight: 600, fontSize: 14.5,
                textDecoration: 'none', background: 'var(--accent)', color: '#0a0a0a',
                fontFamily: 'var(--sans)',
              }}>Send Email →</a>
              <a href="/resume.pdf" download style={{
                padding: '13px 24px', borderRadius: 10, fontWeight: 500, fontSize: 14.5,
                textDecoration: 'none', border: '1px solid var(--border)', color: 'var(--muted)',
                background: 'transparent', fontFamily: 'var(--sans)',
              }}>Resume ↓</a>
            </div>
          </div>

          <div style={{ display: 'grid', gap: 12 }}>
            {contacts.map(c => {
              const Tag = c.href ? 'a' : 'div';
              return (
                <Tag key={c.label} href={c.href || undefined}
                  target={c.href?.startsWith('http') ? '_blank' : undefined}
                  rel={c.href?.startsWith('http') ? 'noopener' : undefined}
                  style={{
                    display: 'flex', alignItems: 'center', gap: 16,
                    padding: '18px 22px', borderRadius: 12,
                    border: '1px solid var(--border)', background: 'var(--card)',
                    textDecoration: 'none', color: 'var(--text)', transition: '0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,213,176,0.2)'; e.currentTarget.style.background = 'var(--card2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--card)'; }}
                >
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(232,213,176,0.06)', border: '1px solid rgba(232,213,176,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17, flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 11.5, color: 'var(--muted)', fontWeight: 500, marginBottom: 2, letterSpacing: '0.04em', textTransform: 'uppercase' }}>{c.label}</div>
                    <div style={{ fontSize: 14, fontWeight: 500, wordBreak: 'break-all' }}>{c.value}</div>
                  </div>
                </Tag>
              );
            })}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){ .contact-grid{ grid-template-columns:1fr!important; } }`}</style>
    </section>
  );
}
