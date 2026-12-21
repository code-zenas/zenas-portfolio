import React from 'react';
import './navbar.scss';

const links = [
  ['#story', 'Story'],
  ['#skills', 'Skills'],
  ['#projects', 'Projects'],
  ['#experience', 'Experience'],
  ['#education', 'Education'],
  ['#certifications', 'Certificates'],
  ['#contact', 'Contact'],
];

const NavBar = () => (
  <nav className="navbar">
    <div className="wrap navbar-inner">
      <a className="logo" href="#top">zenas<span>.</span></a>
      <div className="navlinks">
        {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
      </div>
    </div>
  </nav>
);

export default NavBar;
