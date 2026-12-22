import React, { useState } from 'react';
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

const NavBar = () => {
  // mobile menu open or not
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="wrap navbar-inner">
        <a className="logo" href="#top">zenas<span>.</span></a>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? '✕' : '☰'}
        </button>
        <div className={open ? 'navlinks open' : 'navlinks'}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
