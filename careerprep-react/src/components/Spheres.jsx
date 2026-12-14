import { useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';

/* Golden floating spheres (background canvas). useRef holds the canvas, animation frame id and theme. */
export default function Spheres() {
  const { theme } = useApp();
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef(() => {});

  useEffect(() => {
    themeRef.current = theme;
    redrawRef.current();
  }, [theme]);

  useEffect(() => {
    const cv = canvasRef.current;
    const ctx = cv.getContext('2d');
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1, list = [], raf = 0, last = 0;
    const rnd = (a, b) => a + Math.random() * (b - a);

    function make(initial) {
      const r = rnd(5, 24);
      return { x: rnd(0, W), y: initial ? rnd(-H * 0.1, H) : rnd(-80, -r), r, vy: rnd(14, 46) * (0.5 + r / 40), amp: rnd(8, 36), freq: rnd(0.2, 0.7), ph: rnd(0, 6.28), a: initial ? rnd(0.35, 1) : 0, fade: rnd(8, 26), t: 0, state: 'in', bx: 0 };
    }
    function size() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.width = W + 'px'; cv.style.height = H + 'px';
    }
    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const k = themeRef.current === 'light' ? 0.5 : 1;
      list.forEach((s) => {
        const { r, x, y } = s;
        const al = Math.max(0, s.a) * k;
        if (al <= 0) return;
        ctx.globalAlpha = al;
        let g = ctx.createRadialGradient(x, y, r * 0.8, x, y, r * 2.8);
        g.addColorStop(0, 'rgba(255,196,60,.28)'); g.addColorStop(1, 'rgba(255,196,60,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 2.8, 0, 6.2832); ctx.fill();
        g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r);
        g.addColorStop(0, '#fff3b8'); g.addColorStop(0.25, '#ffd24a'); g.addColorStop(0.7, '#e39a12'); g.addColorStop(1, '#8f5205');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
        g = ctx.createRadialGradient(x + r * 0.35, y + r * 0.5, r * 0.1, x + r * 0.3, y + r * 0.4, r * 0.95);
        g.addColorStop(0, 'rgba(70,30,0,0)'); g.addColorStop(1, 'rgba(70,30,0,.35)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.2, r * 0.12, -0.6, 0, 6.2832); ctx.fill();
      });
      ctx.globalAlpha = 1;
    }
    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      list.forEach((s) => {
        s.t += dt; s.y += s.vy * dt; s.x = s.bx + Math.sin(s.t * s.freq + s.ph) * s.amp;
        if (s.state === 'in') { s.a = Math.min(1, s.a + dt * 0.6); if (s.t > s.fade) s.state = 'out'; }
        else s.a -= dt * 0.5;
        if (s.a <= 0 || s.y > H + s.r * 2) { const n = make(false); n.bx = n.x; Object.assign(s, n); }
      });
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start() { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(tick); }
    function onResize() { size(); list.forEach((s) => { if (s.bx > W) s.bx = rnd(0, W); }); if (reduce) draw(); }
    function onVis() { if (document.hidden) cancelAnimationFrame(raf); else if (!reduce) start(); }

    size();
    const n = W < 700 ? 7 : W < 1100 ? 10 : 14;
    for (let i = 0; i < n; i++) { const s = make(true); s.bx = s.x; list.push(s); }
    redrawRef.current = () => { if (reduce) draw(); };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVis);
    if (reduce) draw(); else start();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return <canvas id="spheres" ref={canvasRef} aria-hidden="true" />;
}
