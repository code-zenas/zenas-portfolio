import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import profilePhoto from '../../Assets/Profile/geenesh.jpg';
import './hero.scss';

const WORDS = [
  'full-stack web apps.',
  'IoT rover platforms.',
  'AI-assisted workflows.',
  'live telemetry dashboards.',
  'software that ships.',
];

function useTyping() {
  const [text, setText] = useState('');
  useEffect(() => {
    let w = 0; let i = 0; let del = false; let timer;
    const tick = () => {
      const word = WORDS[w];
      setText(word.slice(0, i));
      if (!del) {
        i += 1;
        if (i > word.length) { del = true; timer = setTimeout(tick, 1500); return; }
      } else {
        i -= 1;
        if (i === 0) { del = false; w = (w + 1) % WORDS.length; }
      }
      timer = setTimeout(tick, del ? 34 : 62);
    };
    tick();
    return () => clearTimeout(timer);
  }, []);
  return text;
}

// 3d planet background
function ThreeScene() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch (e) {
      return undefined;
    }
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(55, 2, 0.1, 100);
    cam.position.z = 7;

    const planet = new THREE.Mesh(
      new THREE.IcosahedronGeometry(2.1, 2),
      new THREE.MeshBasicMaterial({ color: 0x38e1ff, wireframe: true, transparent: true, opacity: 0.32 })
    );
    planet.position.x = 4.3;
    scene.add(planet);

    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.25, 1),
      new THREE.MeshBasicMaterial({ color: 0x7c6cff, wireframe: true, transparent: true, opacity: 0.5 })
    );
    core.position.x = 4.3;
    scene.add(core);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(3, 0.012, 8, 140),
      new THREE.MeshBasicMaterial({ color: 0x38e1ff, transparent: true, opacity: 0.55 })
    );
    ring.position.x = 4.3;
    ring.rotation.x = 1.25;
    scene.add(ring);

    const starGeo = new THREE.BufferGeometry();
    const N = 650;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N * 3; i += 1) pos[i] = (Math.random() - 0.5) * 26;
    starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({
      color: 0x9fd8ff, size: 0.035, transparent: true, opacity: 0.85,
    })));

    let mx = 0; let my = 0;
    const onMouse = (e) => { mx = e.clientX / window.innerWidth - 0.5; my = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener('mousemove', onMouse);

    const resize = () => {
      const w = canvas.clientWidth; const h = canvas.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
    };
    window.addEventListener('resize', resize);
    resize();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf;
    const anim = (t) => {
      raf = requestAnimationFrame(anim);
      const s = t * 0.00016;
      planet.rotation.y = s * 2.2;
      planet.rotation.x = s;
      core.rotation.y = -s * 3.4;
      ring.rotation.z = s * 1.6;
      cam.position.x += (mx * 1.1 - cam.position.x) * 0.04;
      cam.position.y += (-my * 0.8 - cam.position.y) * 0.04;
      cam.lookAt(1.4, 0, 0);
      renderer.render(scene, cam);
      if (reduced) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(anim);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', resize);
      renderer.dispose();
    };
  }, []);
  return <canvas ref={canvasRef} className="bg3d" aria-hidden="true" />;
}

const Hero = () => {
  const typed = useTyping();
  return (
    <header className="hero">
      <ThreeScene />
      <div>
        <span className="badge">● Open to remote tech roles &amp; internships</span>
        <h1>Geenesh Acharya<br /><span className="grad">Full-Stack Developer</span></h1>
        <p className="typing">I build {typed}<span className="type-caret" /></p>
        <p className="lead">
          I build web platforms and IoT systems — React, Django, Python — and ship them live.
          SNHU Computer Science student with a 4.0 GPA, a completed B.S. in Computing, and a U.S. Army Reserve
          soldier with an active DoD Secret clearance.
        </p>
        <div className="btns">
          <a className="btn primary" href="#projects">View Live Projects</a>
          <a className="btn ghost" href="/assets/Geenesh_Acharya_Resume.pdf" download>Download Résumé</a>
        </div>
      </div>
      <div className="hero-card">
        <img src={profilePhoto} alt="Geenesh Acharya" />
        <h3>Geenesh Acharya</h3>
        <p>Killeen, Texas · Remote, U.S.</p>
        <p className="hero-links">
          <a href="https://github.com/code-zenas" target="_blank" rel="noreferrer">GitHub</a> ·{' '}
          <a href="https://www.linkedin.com/in/geenesh" target="_blank" rel="noreferrer">LinkedIn</a> ·{' '}
          <a href="mailto:geenesh01@gmail.com">Email</a>
        </p>
      </div>
    </header>
  );
};

export default Hero;
