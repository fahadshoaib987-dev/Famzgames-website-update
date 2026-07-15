import { useEffect } from 'react';
import { useApp } from '../context/AppContext';

function shouldSmoothScroll() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // Native scrolling is faster and smoother on touch devices.
  if (window.matchMedia('(pointer: coarse)').matches) return false;
  if (window.matchMedia('(max-width: 900px)').matches) return false;
  return true;
}

export default function SmoothScroll({ children }) {
  const { setScrollProgress } = useApp();

  useEffect(() => {
    if (!shouldSmoothScroll()) {
      const onScroll = () => {
        const limit = document.documentElement.scrollHeight - window.innerHeight;
        setScrollProgress(limit > 0 ? window.scrollY / limit : 0);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    let lenis;
    let rafId;
    let cancelled = false;

    import('lenis').then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({
        duration: 1.4,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ({ scroll, limit }) => {
        setScrollProgress(limit > 0 ? scroll / limit : 0);
      });

      const raf = (time) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      if (lenis) lenis.destroy();
    };
  }, [setScrollProgress]);

  return children;
}
