import React from 'react';
import { skillGroups } from '../../data/content';
import './skills.scss';

const Skills = () => (
  <section id="skills" className="reveal">
    <div className="kicker">Skills</div>
    <h2>What I build with</h2>
    <p className="sub">Full-stack development, data, IoT hardware, and modern AI-assisted workflows — used on real, shipped projects below.</p>
    <div className="grid">
      {skillGroups.map((g) => (
        <div className="card" key={g.title}>
          <h3>{g.title}</h3>
          <p>{g.text}</p>
          <div className="tags">
            {g.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills;
