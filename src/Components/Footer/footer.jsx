import React from 'react';
import './footer.scss';

const Footer = () => (
  <footer className="footer">
    {/* year updates itself */}
    <p>© {new Date().getFullYear()} Geenesh Acharya · Built and deployed by me — zenas.netlify.app · Killeen, Texas</p>
    {/* back to top */}
    <a className="top-link" href="#top">↑ Back to top</a>
  </footer>
);

export default Footer;
