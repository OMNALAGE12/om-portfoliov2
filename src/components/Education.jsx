import React from 'react';
import { useInView } from '../hooks/useInView';
import { Label } from './About';

const edu = [
  { degree: 'Master of Computer Applications (MCA)', college: 'Savitribai Phule Pune University', location: 'Pune, Maharashtra', score: '8.27 CGPA', scoreColor: 'var(--accent)', level: 'Post Graduate' },
  { degree: 'Bachelor of Science in Computer Science (BCS)', college: 'Gopal Krishna Gokhale College', location: 'Shivaji University, Kolhapur', score: '79.12%', scoreColor: 'var(--blue)', level: 'Graduate' },
  { degree: 'Class XII (HSC)', college: 'D.Y. Patil College of Science', location: '', score: '68.46%', scoreColor: 'var(--green)', level: 'Higher Secondary' },
  { degree: 'Class X (SSC)', college: 'Vimal English Medium High School', location: '', score: '71.20%', scoreColor: 'var(--rose)', level: 'Secondary' },
];

export default function Education() {
  const [ref, visible] = useInView();
  return (
    <section id="education" ref={ref} style={{ padding: '120px 5vw', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <Label>Education</Label>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 16, marginBottom: 52 }}>
          Academic<br /><em style={{ color: 'var(--accent)' }}>Foundation</em>
        </h2>

        <div style={{ display: 'grid', gap: 14 }}>
          {edu.map((e, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '24px 28px', borderRadius: 14,
              border: '1px solid var(--border)', background: 'var(--card)',
              transition: '0.2s', gap: 16, flexWrap: 'wrap',
            }}
            onMouseEnter={el => { el.currentTarget.style.borderColor = 'rgba(232,213,176,0.18)'; el.currentTarget.style.background = 'var(--card2)'; }}
            onMouseLeave={el => { el.currentTarget.style.borderColor = 'var(--border)'; el.currentTarget.style.background = 'var(--card)'; }}
            >
              <div style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                  background: 'rgba(232,213,176,0.06)', border: '1px solid rgba(232,213,176,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>🎓</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15.5, marginBottom: 3 }}>{e.degree}</div>
                  <div style={{ color: 'var(--accent)', fontSize: 13, fontWeight: 500, opacity: 0.8 }}>{e.college}</div>
                  {e.location && <div style={{ color: 'var(--muted)', fontSize: 12.5, marginTop: 2 }}>{e.location}</div>}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
                <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--muted)' }}>{e.level}</span>
                <span style={{
                  padding: '5px 14px', borderRadius: 999, fontSize: 13.5, fontWeight: 700,
                  color: e.scoreColor, background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}>{e.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
