'use client';
import { useEffect } from 'react';

export function ScrollRevealSetup() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.remove('rv-hidden');
            (entry.target as HTMLElement).classList.add('rv-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    // Only hide elements below the fold — above-fold content stays visible
    requestAnimationFrame(() => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        if (top >= vh || bottom <= 0) {
          el.classList.add('rv-hidden');
        } else {
          el.classList.add('rv-visible');
        }
        io.observe(el);
      });
    });

    return () => io.disconnect();
  }, []);

  return null;
}
