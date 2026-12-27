import React from 'react';
import { featuredProject, projects } from '../../data/content';
import './projects.scss';

const Projects = () => (
  <section id="projects" className="reveal">
    <div className="kicker">Projects</div>
    <h2>Proof, not promises</h2>
    <p className="sub">Live deployments and open-source code you can inspect right now.</p>
    <div className="grid">
      <div className="feature">
        <h3>{featuredProject.title}</h3>
        <p>{featuredProject.text}</p>
        <div className="tags">
          {featuredProject.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        <div className="btns feature-btns">
          <a className="btn primary" href={featuredProject.live} target="_blank" rel="noreferrer">▶ Live Demo</a>
          <a className="btn ghost" href={featuredProject.code} target="_blank" rel="noreferrer">View Code</a>
        </div>
      </div>
      {projects.map((p) => (
        <div className="card" key={p.title}>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
          <div className="tags">
            {p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
          <p className="project-link">
            {p.live && <a href={p.live} target="_blank" rel="noreferrer">▶ Live Demo&nbsp;&nbsp;</a>}
            <a href={p.code} target="_blank" rel="noreferrer">GitHub →</a>
          </p>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;
