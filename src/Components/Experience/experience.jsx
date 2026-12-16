import React from 'react';
import { experience } from '../../data/content';
import './experience.scss';

const Experience = () => (
  <section id="experience" className="reveal">
    <div className="kicker">Experience</div>
    <h2>Where I've worked</h2>
    <p className="sub">From web development in Nepal to the U.S. Army Reserve and American manufacturing.</p>
    <div className="timeline">
      {experience.map((job) => (
        <div className="t-item" key={job.title}>
          <span className="when">{job.when}</span>
          <h3>{job.title}</h3>
          <p>{job.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;
