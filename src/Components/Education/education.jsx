import React from 'react';
import { education } from '../../data/content';
import './education.scss';

const Education = () => (
  <section id="education" className="reveal">
    <div className="kicker">Education &amp; Certificates</div>
    <h2>Credentials</h2>
    <p className="sub" />
    <div className="grid">
      {education.map((e) => (
        <div className="card" key={e.title}>
          <h3>{e.title}</h3>
          <p>{e.text}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Education;
