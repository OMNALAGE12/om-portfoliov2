import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)', padding: '32px 5vw',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      color: 'var(--soft)', fontSize: 13, flexWrap: 'wrap', gap: 12,
    }}>
      <span style={{ fontFamily: 'var(--serif)', color: 'var(--accent)', fontSize: 16 }}>Om.</span>
      <span>© 2025 Om Pandurang Nalage · AWS Data Engineer · Pune</span>
      <a href="https://www.linkedin.com/in/om-nalage2223" target="_blank" rel="noopener" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: 13 }}>LinkedIn ↗</a>
    </footer>
  );
}
