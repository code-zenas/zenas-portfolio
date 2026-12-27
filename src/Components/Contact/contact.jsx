import React from 'react';
import './contact.scss';

const Contact = () => (
  <div className="contact reveal" id="contact">
    <div className="kicker">Contact</div>
    <h2>Let's build something</h2>
    <p>I'm looking for remote tech roles and internships where I can ship real products — IT, software, cloud, cybersecurity, or automation.</p>
    <div className="btns contact-btns">
      <a className="btn primary" href="mailto:geenesh01@gmail.com">geenesh01@gmail.com</a>
      <a className="btn ghost" href="https://www.linkedin.com/in/geenesh" target="_blank" rel="noreferrer">LinkedIn</a>
      <a className="btn ghost" href="https://github.com/code-zenas" target="_blank" rel="noreferrer">GitHub</a>
    </div>
  </div>
);

export default Contact;
