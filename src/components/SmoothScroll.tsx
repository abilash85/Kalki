import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

/**
 * Momentum ("buttery") scrolling for mouse wheels and trackpads, via Lenis.
 * Touch devices keep their native scrolling, which is already smooth.
 * Turned off for visitors who ask their system for reduced motion.
 */
export default function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const location = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.09, // lower = glidier, higher = snappier
      wheelMultiplier: 1,
      smoothWheel: true,
      autoRaf: true,
    });
    lenisRef.current = lenis;
    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // On every navigation (links, back, forward), React Router's
  // <ScrollRestoration> sets the scroll position in a layout effect, before
  // paint. Running right after it (this component is rendered after it), jump
  // Lenis to that position so it doesn't glide back to the previous page's spot.
  useLayoutEffect(() => {
    lenisRef.current?.scrollTo(window.scrollY, { immediate: true, force: true });
  }, [location.key]);

  return null;
}
