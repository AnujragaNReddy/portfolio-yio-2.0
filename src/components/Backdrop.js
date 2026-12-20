import { useEffect, useRef } from 'react';
import { BACKDROPS } from '../styles/backdrops';

/** The moving picture behind the page. One canvas, one loop: the style decides what is painted on it. */
function Backdrop({ styleId }) {
  const canvasRef = useRef(null);
  const create = BACKDROPS[styleId];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !create || typeof window.CanvasRenderingContext2D === 'undefined') return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;
    const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const env = { w: 0, h: 0, scroll: window.scrollY, x: -999, y: -999, isStill };
    let paint = null;
    let frame = 0;
    let last = 0;

    const resize = () => {
      const { innerWidth: w, innerHeight: h } = window;
      // Phones resize on every scroll as the address bar hides: keep the picture unless the change is real.
      if (paint && w === env.w && Math.abs(h - env.h) < 120) return;
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      env.w = w;
      env.h = h;
      canvas.width = Math.round(w * scale);
      canvas.height = Math.round(h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      paint = create(ctx, env);
      if (isStill) paint(4, 0);
    };
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      env.scroll = window.scrollY;
      paint(now / 1000, dt);
      frame = requestAnimationFrame(tick);
    };
    const move = (e) => {
      env.x = e.clientX;
      env.y = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    if (!isStill) {
      window.addEventListener('pointermove', move, { passive: true });
      frame = requestAnimationFrame(tick);
    }
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, [create]);

  return create ? <canvas key={styleId} ref={canvasRef} className="backdrop" aria-hidden="true" /> : null;
}

export default Backdrop;
