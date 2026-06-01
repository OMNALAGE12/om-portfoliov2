import React from 'react';
import { useInView } from '../hooks/useInView';
import { Label } from './About';

const bullets = [
  'Designed and developed end-to-end ETL data pipelines using AWS Glue, PySpark, Python, SQL, Amazon S3, AWS Lambda, and Amazon EventBridge.',
  'Built and maintained S3-based Data Lake architecture with Landing, Raw, Processed, and Curated layers for structured and semi-structured datasets.',
  'Developed AWS Glue PySpark jobs for data cleansing, transformation, enrichment, standardisation, validation, and schema management.',
  'Created AWS Glue Crawlers and Glue Data Catalog tables for schema discovery and metadata management.',
  'Implemented real-time data ingestion pipelines using Amazon Kinesis and AWS Lambda.',
  'Used Amazon Redshift for data warehousing, analytical reporting, and business query support.',
  'Optimised Athena and Redshift SQL queries using filters, joins, partition pruning, and proper column selection.',
  'Implemented data quality checks for null values, duplicate records, invalid records, and schema mismatches.',
  'Converted transformed datasets into Parquet format to improve storage efficiency and query performance.',
  'Monitored Glue jobs, Lambda executions, Kinesis triggers, and pipeline failures using Amazon CloudWatch.',
  'Managed IAM roles and policies for secure service-to-service access across AWS services.',
  'Worked in Agile environments using Jira for sprint tasks, daily updates, and issue tracking.',
];

export default function Experience() {
  const [ref, visible] = useInView();
  return (
    <section id="experience" ref={ref} style={{ padding: '120px 5vw', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <Label>Experience</Label>
        <div style={{ display: 'grid', gridTemplateColumns: '340px 1fr', gap: 64, marginTop: 48, alignItems: 'start' }} className="exp-grid">
          {/* Left sticky info */}
          <div style={{ position: 'sticky', top: 100 }}>
            <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,3.5vw,48px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, marginBottom: 24 }}>
              Work<br /><em style={{ color: 'var(--accent)' }}>Experience</em>
            </h2>
            <div style={{ padding: 24, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--card)' }}>
              <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4 }}>AWS Data Engineer</div>
              <div style={{ color: 'var(--accent)', fontSize: 13.5, fontWeight: 500, marginBottom: 12 }}>Aspire Softtech Pvt. Ltd.</div>
              <div style={{ color: 'var(--muted)', fontSize: 12.5 }}>Pune, India</div>
              <div style={{ marginTop: 14, display: 'inline-block', padding: '5px 12px', borderRadius: 6, background: 'rgba(168,200,154,0.1)', border: '1px solid rgba(168,200,154,0.25)', color: 'var(--green)', fontSize: 12, fontWeight: 600 }}>
                June 2023 – Present
              </div>
            </div>
          </div>

          {/* Right bullets */}
          <div style={{ display: 'grid', gap: 10 }}>
            {bullets.map((b, i) => (
              <div key={i} style={{
                padding: '16px 20px', borderRadius: 12,
                border: '1px solid var(--border2)', background: 'var(--card)',
                display: 'flex', gap: 14, alignItems: 'flex-start',
                transition: '0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(232,213,176,0.15)'; e.currentTarget.style.background = 'var(--card2)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.background = 'var(--card)'; }}
              >
                <span style={{ color: 'var(--accent)', opacity: 0.5, fontSize: 12, marginTop: 2, flexShrink: 0 }}>▸</span>
                <span style={{ color: 'var(--muted)', fontSize: 14.5, lineHeight: 1.65 }}>{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:900px){ .exp-grid{ grid-template-columns:1fr!important; } }`}</style>
    </section>
  );
}
