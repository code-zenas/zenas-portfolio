import React, { useState, useEffect } from 'react';
import { certificates } from '../../data/content';
import './certifications.scss';

// filter buttons
const filters = [
  { key: 'all', label: 'All' },
  { key: 'tech', label: 'Tech' },
  { key: 'army', label: 'Army' },
  { key: 'work', label: 'Work' },
  { key: 'volunteer', label: 'Volunteer' },
];

const Certifications = () => {
  const [type, setType] = useState('all');
  const [open, setOpen] = useState(null);

  // esc key closes popup
  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);

  // show only selected type
  const list = type === 'all'
    ? certificates
    : certificates.filter((c) => c.type === type);

  return (
    <section id="certifications" className="reveal">
      <div className="kicker">Certifications</div>
      <h2>My certificate wall</h2>
      <p className="sub">Certificates I earned from tech, Army and work. Click a card to see my certificate.</p>

      <div className="cert-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={type === f.key ? 'active' : ''}
            aria-pressed={type === f.key}
            onClick={() => setType(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="cert-grid">
        {list.map((c) => {
          // no file yet, just show card
          const card = (
            <>
              <span className="cert-icon">{c.icon}</span>
              <h3>{c.name}</h3>
              <p>{c.from}</p>
              {c.file && <span className="cert-view">👁 View certificate</span>}
            </>
          );
          return c.file ? (
            <button type="button" className="cert-card" key={c.name} onClick={() => setOpen(c)}>
              {card}
            </button>
          ) : (
            <div className="cert-card no-click" key={c.name}>{card}</div>
          );
        })}
      </div>

      {/* certificate popup */}
      {open && (
        <div className="cert-popup" onClick={() => setOpen(null)}>
          <div
            className="cert-popup-box"
            role="dialog"
            aria-modal="true"
            aria-label={open.name}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cert-popup-head">
              <h3>{open.name}</h3>
              <button type="button" aria-label="Close" onClick={() => setOpen(null)}>✕</button>
            </div>
            <img src={open.file} alt={open.name} />
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
