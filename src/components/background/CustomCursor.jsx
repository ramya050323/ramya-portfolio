import { useEffect, useRef, useState } from "react";

/**
 * Replaces the system cursor with a violet ring + aqua dot on devices with a
 * fine pointer (mouse/trackpad). Disabled outright on touch devices — the
 * system cursor is never hidden unless this is active, and it never blocks
 * interaction since both elements are pointer-events: none.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer.matches && !reduced);

    const onPointerChange = (e) => setEnabled(e.matches && !reduced);
    finePointer.addEventListener("change", onPointerChange);

    return () => finePointer.removeEventListener("change", onPointerChange);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let raf;
    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };
    const onOver = (e) => {
      const interactive = e.target.closest && e.target.closest("a, button");
      if (ringRef.current) {
        ringRef.current.style.width = interactive ? "56px" : "32px";
        ringRef.current.style.height = interactive ? "56px" : "32px";
        ringRef.current.style.borderColor = interactive ? "#45e0d0" : "#8b7cf6";
        ringRef.current.style.background = interactive ? "rgba(69,224,208,0.08)" : "transparent";
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseover", onOver);

    function loop() {
      ring.current.x += (pos.current.x - ring.current.x) * 0.18;
      ring.current.y += (pos.current.y - ring.current.y) * 0.18;
      if (dotRef.current)
        dotRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px) translate(-50%,-50%)`;
      if (ringRef.current)
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full pointer-events-none z-[9999]"
        style={{ background: "#45e0d0", boxShadow: "0 0 10px #45e0d0" }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 rounded-full border pointer-events-none z-[9998] transition-[width,height,border-color,background] duration-200 ease-out"
        style={{ borderColor: "#8b7cf6" }}
      />
    </>
  );
}
