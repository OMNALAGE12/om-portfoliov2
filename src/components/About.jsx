import React from 'react';
import { useInView } from '../hooks/useInView';

export default function About() {
  const [ref, visible] = useInView();
  const fade = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'none' : 'translateY(24px)',
    transition: 'opacity 0.8s ease, transform 0.8s ease',
  };

  return (
    <section id="about" ref={ref} style={{ padding: '120px 5vw', maxWidth: 1200, margin: '0 auto' }}>
      <div style={fade}>
        <Label>About</Label>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start', marginTop: 48 }} className="about-grid">
          <div>
            <h2 style={{
              fontFamily: 'var(--serif)', fontSize: 'clamp(36px,4vw,56px)',
              fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1,
              color: 'var(--text)', marginBottom: 28,
            }}>
              Cloud-first engineer,<br /><em style={{ color: 'var(--accent)' }}>data obsessed.</em>
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.8, marginBottom: 20 }}>
              I'm Om Pandurang Nalage, an AWS Data Engineer based in Pune, India. I architect and implement robust, scalable data solutions on AWS cloud infrastructure with a focus on performance and reliability.
            </p>
            <p style={{ color: 'var(--muted)', fontSize: 16, lineHeight: 1.8 }}>
              My work spans ETL pipeline development, data lake design, real-time processing, and healthcare analytics — delivering enterprise-grade solutions that turn raw data into business insight.
            </p>
          </div>

          {/* Bento cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {[
              { icon: '🏗️', title: 'Data Lake Design', desc: 'S3 multi-layer architecture with Landing, Raw, Processed & Curated zones.' },
              { icon: '⚙️', title: 'ETL Engineering', desc: 'AWS Glue, PySpark & EMR pipelines for structured and semi-structured data.' },
              { icon: '📊', title: 'Analytics', desc: 'Athena & Redshift for querying, reporting and business insights.' },
              { icon: '🔒', title: 'Data Quality', desc: 'Automated validation, schema checks, null handling & quality frameworks.' },
            ].map(c => (
              <div key={c.title} style={{
                padding: 22, borderRadius: 14, border: '1px solid var(--border)',
                background: 'var(--card)', transition: '0.25s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,213,176,0.2)'; e.currentTarget.style.background = 'var(--card2)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.background = 'var(--card)'; }}
              >
                <div style={{ fontSize: 22, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontSize: 13.5, fontWeight: 600, marginBottom: 6, color: 'var(--text)' }}>{c.title}</div>
                <div style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.6 }}>{c.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`.about-grid{ @media(max-width:768px){ grid-template-columns:1fr!important; } }`}</style>
    </section>
  );
}

function Label({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
      <span style={{ width: 24, height: 1, background: 'var(--accent)', opacity: 0.5 }} />
      <span style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', opacity: 0.7 }}>{children}</span>
    </div>
  );
}

export { Label };
