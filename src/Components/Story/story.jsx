import React, { useEffect, useRef, useState } from 'react';
import { storyChapters } from '../../data/content';
import './story.scss';

// "The Climb" — scroll through the chapters and badges drop into the backpack.
const Story = () => {
  const [unlocked, setUnlocked] = useState(0); // chapters reached
  const [active, setActive] = useState(0);
  const chapterRefs = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number(e.target.dataset.index);
            setActive(idx);
            setUnlocked((u) => Math.max(u, idx + 1));
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px' }
    );
    chapterRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const totalBadges = storyChapters.reduce((n, c) => n + (c.badges ? c.badges.length : 0), 0);
  const earnedBadges = storyChapters
    .slice(0, unlocked)
    .reduce((n, c) => n + (c.badges ? c.badges.length : 0), 0);
  const progress = Math.round((unlocked / storyChapters.length) * 100);

  return (
    <section id="story" className="reveal">
      <div className="kicker">My Story — The Climb</div>
      <h2>From Itahari to Texas</h2>
      <p className="sub">
        Not a straight line — a built one. Scroll the climb: every stage earns a badge,
        and the backpack grows. Every chapter is verifiable: degrees, service, and code you can open.
      </p>

      <div className="climb">
        <aside className="backpack" aria-label="Backpack of earned badges">
          <div className="backpack-card">
            <div className="backpack-icon" style={{ transform: `scale(${1 + earnedBadges * 0.022})` }}>🎒</div>
            <h3>The Backpack</h3>
            <p className="backpack-count">{earnedBadges} / {totalBadges} badges earned</p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="badge-grid">
              {storyChapters.map((c, ci) => (c.badges || []).map((b) => {
                const earned = ci < unlocked;
                return (
                  <div className={`badge-chip${earned ? ' earned' : ''}`} key={b.label} title={b.label}>
                    <span className="badge-emoji">{earned ? b.icon : '🔒'}</span>
                    <span className="badge-label">{b.label}</span>
                  </div>
                );
              }))}
            </div>
            <p className="backpack-note">
              {unlocked >= storyChapters.length
                ? 'Summit in sight — the next badges are the goal. 🚀'
                : 'Keep scrolling to climb…'}
            </p>
          </div>
        </aside>

        <div className="story">
          {storyChapters.map((c, i) => (
            <div
              className={`chapter reveal${i === active ? ' active' : ''}`}
              key={c.year}
              data-index={i}
              ref={(el) => { chapterRefs.current[i] = el; }}
            >
              <div className="yr">{c.year}</div>
              <div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <div className="chapter-badges">
                  {(c.badges || []).map((b) => (
                    <span className={`tag${i < unlocked ? ' tag-earned' : ''}`} key={b.label}>
                      {b.icon} {b.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Story;
