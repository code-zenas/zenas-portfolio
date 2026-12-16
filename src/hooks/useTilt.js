import { useEffect } from 'react';

// 3D tilt on cards (desktop hover only).
export default function useTilt() {
  useEffect(() => {
    if (!window.matchMedia('(hover:hover)').matches) return undefined;
    const cards = document.querySelectorAll('.card, .feature, .hero-card');
    const handlers = [];
    cards.forEach((c) => {
      const move = (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
      };
      const leave = () => { c.style.transform = ''; };
      c.addEventListener('mousemove', move);
      c.addEventListener('mouseleave', leave);
      handlers.push([c, move, leave]);
    });
    return () => handlers.forEach(([c, move, leave]) => {
      c.removeEventListener('mousemove', move);
      c.removeEventListener('mouseleave', leave);
    });
  }, []);
}
