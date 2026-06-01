import React from 'react';
import { useInView } from '../hooks/useInView';
import { Label } from './About';

const groups = [
  { title: 'AWS Cloud', color: 'var(--accent)', chips: ['Amazon S3','AWS Glue','AWS Lambda','Amazon EMR','Amazon Redshift','Amazon Athena','Amazon Kinesis','EventBridge','CloudWatch','IAM','Secrets Manager','AWS CLI','Amazon Aurora','Amazon RDS','Amazon DynamoDB','Amazon EC2'] },
  { title: 'Data Engineering', color: 'var(--blue)', chips: ['ETL / ELT Pipelines','Data Lake Design','Data Warehousing','Batch Processing','Real-Time Processing','Data Validation','Data Quality Checks','Schema Validation','Parquet Format','Partitioning Strategies','Medallion Architecture','Glue Data Catalog'] },
  { title: 'Languages', color: 'var(--green)', chips: ['Python','PySpark','SQL','Boto3','Bash / Shell','HiveQL','MySQL','PostgreSQL'] },
  { title: 'Tools & Platforms', color: 'var(--rose)', chips: ['Apache Airflow','Git','GitHub','Jira','Linux / Unix','DBeaver','Jupyter','VS Code','AWS CodePipeline'] },
];

export default function Skills() {
  const [ref, visible] = useInView();
  return (
    <section id="skills" ref={ref} style={{ padding: '120px 5vw', background: 'var(--surface)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'all 0.8s ease' }}>
        <Label>Skills</Label>
        <h2 style={{ fontFamily: 'var(--serif)', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 400, letterSpacing: '-0.03em', lineHeight: 1.1, marginTop: 16, marginBottom: 52 }}>
          Full-stack AWS<br /><em style={{ color: 'var(--accent)' }}>data toolkit.</em>
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 16 }} className="skills-grid">
          {groups.map(g => (
            <div key={g.title} style={{
              padding: 28, borderRadius: 16, border: '1px solid var(--border)',
              background: 'var(--card)', transition: '0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(232,213,176,0.15)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: g.color, opacity: 0.8, marginBottom: 18 }}>{g.title}</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {g.chips.map(c => <Chip key={c}>{c}</Chip>)}
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media(max-width:768px){ .skills-grid{ grid-template-columns:1fr!important; } }`}</style>
    </section>
  );
}

function Chip({ children }) {
  const [hov, setHov] = React.useState(false);
  return (
    <span
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        padding: '6px 12px', borderRadius: 7, fontSize: 12.5, fontWeight: 400,
        background: hov ? 'rgba(232,213,176,0.08)' : 'rgba(255,255,255,0.04)',
        border: hov ? '1px solid rgba(232,213,176,0.25)' : '1px solid var(--border2)',
        color: hov ? 'var(--text)' : 'var(--muted)',
        transform: hov ? 'translateY(-1px)' : 'none',
        transition: '0.15s', cursor: 'default',
      }}
    >{children}</span>
  );
}
