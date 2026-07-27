import { useEffect, useRef } from "react";

const VIOLET_RGB = "139,124,246";
const AQUA_RGB = "69,224,208";
const EMBER_RGB = "255,107,129";
const TEXT_RGB = "238,240,251";

/**
 * Fixed full-screen canvas: a drifting particle network with a twinkling
 * starfield, a cursor-following "hub" effect, click ripples, and the
 * occasional packet traveling along an edge. Pauses expensive work when the
 * tab isn't visible and honors prefers-reduced-motion.
 */
export default function NetworkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w, h, nodes, stars, packets, ripples, raf, t = 0;
    let running = true;
    const mouse = { x: -9999, y: -9999, active: false };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = canvas.width = canvas.offsetWidth * dpr;
      h = canvas.height = canvas.offsetHeight * dpr;
    }

    function init() {
      resize();
      const density = reduced ? 46000 : 26000;
      const count = Math.min(60, Math.floor((canvas.offsetWidth * canvas.offsetHeight) / density));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22 * dpr,
        vy: (Math.random() - 0.5) * 0.22 * dpr,
      }));
      stars = Array.from({ length: 90 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.2 + 0.4) * dpr,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.04 * dpr,
        vy: (Math.random() - 0.5) * 0.04 * dpr,
      }));
      packets = [];
      ripples = [];
    }

    function onMove(e) {
      mouse.x = e.clientX * dpr;
      mouse.y = e.clientY * dpr;
      mouse.active = true;
    }
    function onLeave() {
      mouse.active = false;
    }
    function onClick(e) {
      ripples.push({ x: e.clientX * dpr, y: e.clientY * dpr, r: 0, alpha: 0.55 });
    }

    function maybeSpawnPacket(edges) {
      if (edges.length && Math.random() < 0.012 && packets.length < 7) {
        const e = edges[Math.floor(Math.random() * edges.length)];
        packets.push({ a: e.a, b: e.b, t: 0, speed: 0.006 + Math.random() * 0.006 });
      }
    }

    function frame() {
      if (!running) return;
      t += 0.016;
      ctx.clearRect(0, 0, w, h);

      stars.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        if (s.x < 0) s.x = w;
        if (s.x > w) s.x = 0;
        if (s.y < 0) s.y = h;
        if (s.y > h) s.y = 0;
        const twinkle = 0.25 + 0.35 * Math.abs(Math.sin(t * s.speed + s.phase));
        ctx.fillStyle = `rgba(${TEXT_RGB},${twinkle})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const maxDist = 150 * dpr;
      const repelRadius = 170 * dpr;
      const edges = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (mouse.active && !reduced) {
          const dx = n.x - mouse.x, dy = n.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          if (dist < repelRadius) {
            const force = (1 - dist / repelRadius) * 0.55;
            n.vx += (dx / dist) * force;
            n.vy += (dy / dist) * force;
          }
        }

        n.vx += (Math.random() - 0.5) * 0.01 * dpr;
        n.vy += (Math.random() - 0.5) * 0.01 * dpr;
        n.vx *= 0.97;
        n.vy *= 0.97;

        const speed = Math.sqrt(n.vx * n.vx + n.vy * n.vy);
        const maxSpeed = 0.9 * dpr;
        if (speed > maxSpeed) {
          n.vx = (n.vx / speed) * maxSpeed;
          n.vy = (n.vy / speed) * maxSpeed;
        }

        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.35;
            ctx.strokeStyle = `rgba(${VIOLET_RGB},${alpha})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
            edges.push({ a, b });
          }
        }
      }

      if (mouse.active) {
        nodes.forEach((n) => {
          const dx = n.x - mouse.x, dy = n.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 230 * dpr) {
            const alpha = (1 - dist / (230 * dpr)) * 0.55;
            ctx.strokeStyle = `rgba(${AQUA_RGB},${alpha})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        });
        ctx.fillStyle = `rgba(${AQUA_RGB},0.9)`;
        ctx.shadowColor = `rgb(${AQUA_RGB})`;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 3 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      ripples = ripples.filter((r) => r.alpha > 0);
      ripples.forEach((r) => {
        r.r += 3.2 * dpr;
        r.alpha -= 0.014;
        ctx.strokeStyle = `rgba(${EMBER_RGB},${Math.max(r.alpha, 0)})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      });

      if (!reduced) maybeSpawnPacket(edges);

      packets = packets.filter((p) => p.t <= 1);
      packets.forEach((p) => {
        p.t += p.speed;
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        ctx.fillStyle = `rgb(${AQUA_RGB})`;
        ctx.shadowColor = `rgb(${AQUA_RGB})`;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(x, y, 2.2 * dpr, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      nodes.forEach((n) => {
        ctx.fillStyle = `rgba(${AQUA_RGB},0.55)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6 * dpr, 0, Math.PI * 2);
        ctx.fill();
      });

      raf = requestAnimationFrame(frame);
    }

    function onVisibilityChange() {
      if (document.hidden) {
        running = false;
        cancelAnimationFrame(raf);
      } else if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    let resizeTimeout;
    function onResize() {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(init, 150);
    }

    init();
    frame();
    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimeout);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0"
      style={{ opacity: 0.85 }}
    />
  );
}
