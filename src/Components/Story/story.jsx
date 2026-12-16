import React from 'react';
import { storyChapters } from '../../data/content';
import './story.scss';

const Story = () => (
  <section id="story" className="reveal">
    <div className="kicker">My Story</div>
    <h2>From Itahari to Texas</h2>
    <p className="sub">Not a straight line — a built one. Every chapter below is verifiable: degrees, deployments, and code you can open.</p>
    <div className="story">
      {storyChapters.map((c) => (
        <div className="chapter reveal" key={c.year}>
          <div className="yr">{c.year}</div>
          <div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Story;
