import React from 'react';
import NavBar from './Components/NavBar/navbar.jsx';
import Hero from './Components/Hero/hero.jsx';
import Stats from './Components/Stats/stats.jsx';
import Story from './Components/Story/story.jsx';
import Skills from './Components/Skills/skills.jsx';
import Projects from './Components/Projects/projects.jsx';
import Experience from './Components/Experience/experience.jsx';
import Education from './Components/Education/education.jsx';
import Certifications from './Components/Certifications/certifications.jsx';
import Contact from './Components/Contact/contact.jsx';
import Footer from './Components/Footer/footer.jsx';
import useReveal from './hooks/useReveal';
import useTilt from './hooks/useTilt';
import './styles/global.scss';

function App() {
  useReveal();
  useTilt();
  return (
    <>
      {/* skip nav for keyboard users */}
      <a className="skip-link" href="#top">Skip to content</a>
      <NavBar />
      <main className="wrap" id="top" tabIndex={-1}>
        <Hero />
        <Stats />
        <Story />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
