import React, { useEffect, useRef } from 'react';
import { stats } from '../../data/content';
import './stats.scss';

function Counter({ value }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    const num = parseFloat(value);
    if (Number.isNaN(num)) { el.textContent = value; return undefined; }
    const dec = value.includes('.') ? 1 : 0;
    let raf; let start = null;
    const step = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      el.textContent = (num * p).toFixed(dec) + (value.includes('+') && p === 1 ? '+' : '');
      if (p < 1) raf = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries, o) => entries.forEach((e) => {
      if (e.isIntersecting) { raf = requestAnimationFrame(step); o.disconnect(); }
    }));
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <b ref={ref}>{value}</b>;
}

const Stats = () => (
  <>
    <div className="stats">
      {stats.map((s) => (
        <div className="stat" key={s.label}>
          <Counter value={s.value} />
          <span>{s.label}</span>
        </div>
      ))}
    </div>
    <p className="stats-note">* B.S. Computing completed (LMU, 2024) · B.S. Computer Science in progress (SNHU, 2028)</p>
  </>
);

export default Stats;
