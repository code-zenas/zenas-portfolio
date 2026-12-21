import React, { useState } from 'react';
import { certificates } from '../../data/content';
import './certifications.scss';

// filter buttons
const filters = [
  { key: 'all', label: 'All' },
  { key: 'tech', label: 'Tech' },
  { key: 'army', label: 'Army' },
  { key: 'work', label: 'Work' },
];

const Certifications = () => {
  const [type, setType] = useState('all');

  // show only selected type
  const list = type === 'all'
    ? certificates
    : certificates.filter((c) => c.type === type);

  return (
    <section id="certifications" className="reveal">
      <div className="kicker">Certifications</div>
      <h2>My certificate wall</h2>
      <p className="sub">Certificates I earned from tech, Army and work. More coming soon.</p>

      <div className="cert-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            type="button"
            className={type === f.key ? 'active' : ''}
            onClick={() => setType(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="cert-grid">
        {list.map((c) => (
          <div className="cert-card" key={c.name}>
            <span className="cert-icon">{c.icon}</span>
            <h3>{c.name}</h3>
            <p>{c.from}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
