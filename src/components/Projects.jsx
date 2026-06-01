import React, { useState } from 'react';
import { useInView } from '../hooks/useInView';
import { Label } from './About';

const projects = [
  {
    num: '01',
    name: 'Healthcare Payments Data Platform',
    domain: 'Healthcare',
    color: 'var(--blue)',
    colorBg: 'rgba(138,180,212,0.08)',
    tags: ['AWS Glue','Amazon S3','PySpark','EMR','Lambda','Athena','Redshift','EventBridge','Kinesis','CloudWatch'],
    desc: 'A healthcare financial data engineering project inspired by Zelis-style healthcare operations. Processes payer, provider, claims, payment, remittance, member, and healthcare transaction data.',
    detail: 'The platform ingests, transforms, validates, and stores healthcare financial data into a centralised AWS data lake and Amazon Redshift warehouse for analytics, reporting, payment insights, claims monitoring, and business decision-making.',
    pipeline: ['S3 Landing Zone','Glue ETL + PySpark','Lambda Validation','Redshift Warehouse','Athena Analytics'],
  },
  {
    num: '02',
    name: 'ShopEasy Ecommerce Data Engineering Platform',
    domain: 'Ecommerce',
    color: 'var(--rose)',
    colorBg: 'rgba(212,160,160,0.08)',
    tags: ['AWS Glue','Amazon S3','PySpark','Athena','Redshift','Glue Catalog','Lambda','CloudWatch'],
    desc: 'An AWS-based data engineering project focused on processing customer, product, order, payment, cart, inventory, shipment, review, and clickstream data from ecommerce applications.',
    detail: 'Builds scalable data pipelines to ingest raw ecommerce data into S3, transform and validate using AWS Glue and PySpark, catalog metadata using Glue Data Catalog, and load curated datasets into Redshift for sales analytics, customer behaviour analysis, inventory monitoring, and business reporting.',
    pipeline: ['Raw Ecommerce Data','S3 Data Lake','Glue + PySpark','Glue Catalog','Redshift + Athena'],
  },
];

export default function Projects() {
  const [ref, visible] = useInView();
  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section id="projects" ref={ref} style={{ padding: '120px 5vw', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <Label>Projects</Label>

        {/* Tab switcher */}
        <div style={{ display: 'flex', gap: 12, marginTop: 48, marginBottom: 40, flexWrap: 'wrap' }}>
          {projects.map((pr, i) => (
            <button key={i} onClick={() => setActive(i)} style={{
              padding: '10px 22px', borderRadius: 10, border: '1px solid',
              borderColor: active === i ? p.color : 'var(--border)',
              background: active === i ? p.colorBg : 'transparent',
              color: active === i ? 'var(--text)' : 'var(--muted)',
              fontSize: 14, fontWeight: 500, cursor: 'pointer',
              fontFamily: 'var(--sans)', transition: '0.2s',
            }}>
              <span style={{ opacity: 0.5, marginRight: 8, fontFamily: 'var(--serif)', fontStyle: 'italic' }}>{pr.num}</span>
              {pr.domain}
            </button>
          ))}
        </div>

        {/* Project card */}
        <div style={{
          borderRadius: 20, border: '1px solid var(--border)',
          background: 'var(--card)', overflow: 'hidden',
          transition: '0.3s',
        }}>
          {/* Header */}
          <div style={{ padding: '36px 40px', borderBottom: '1px solid var(--border)', background: p.colorBg }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: p.color, marginBottom: 10, opacity: 0.8 }}>{p.domain} · AWS Data Engineering</div>
            <h3 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(22px,3vw,36px)', fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.2 }}>{p.name}</h3>
          </div>

          {/* Body */}
          <div style={{ padding: '36px 40px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }} className="proj-body">
            <div>
              <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8, marginBottom: 16 }}>{p.desc}</p>
              <p style={{ color: 'var(--muted)', fontSize: 15, lineHeight: 1.8 }}>{p.detail}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                {p.tags.map(t => (
                  <span key={t} style={{
                    padding: '5px 11px', borderRadius: 6, fontSize: 12, fontWeight: 500,
                    border: '1px solid var(--border)', color: 'var(--muted)', background: 'var(--card2)',
                  }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Pipeline */}
            <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: 14, padding: 24, border: '1px solid var(--border2)' }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20 }}>Pipeline Flow</div>
              {p.pipeline.map((step, i) => (
                <div key={i}>
                  <div style={{
                    padding: '12px 16px', borderRadius: 10,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border2)',
                    display: 'flex', alignItems: 'center', gap: 12,
                  }}>
                    <span style={{ width: 22, height: 22, borderRadius: 6, background: p.colorBg, border: `1px solid ${p.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: p.color, flexShrink: 0 }}>{i+1}</span>
                    <span style={{ fontSize: 13.5, fontWeight: 500 }}>{step}</span>
                  </div>
                  {i < p.pipeline.length - 1 && (
                    <div style={{ width: 1, height: 10, background: 'var(--border)', margin: '0 0 0 27px' }} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){ .proj-body{ grid-template-columns:1fr!important; } }`}</style>
    </section>
  );
}
