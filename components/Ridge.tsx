"use client";
import { useEffect, useRef } from "react";

// Terrain drawn as ridge lines. Your cursor raises a hill; click to drop patrol waypoints that link into a route.
export default function Ridge() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!; const ctx = cv.getContext("2d")!;
    const mouse = { x: -999, y: -999, sx: -999, sy: -999 };
    const pts: { x: number; y: number }[] = [];
    let w = 0, h = 0, raf = 0, t = 0;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fit = () => { const r = cv.getBoundingClientRect(); const d = devicePixelRatio || 1; w = r.width; h = r.height; cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const height = (x: number, y: number) => {
      let v = Math.sin(x * 0.011 + t * 0.4 + y * 0.02) * 9 + Math.sin(x * 0.027 - y * 0.015 + t * 0.3) * 5;
      const dx = x - mouse.sx, dy = (y - mouse.sy) * 1.6;
      v += 70 * Math.exp(-(dx * dx + dy * dy) / 9000);
      return v;
    };
    const draw = () => {
      t += calm ? 0 : 0.012;
      mouse.sx += (mouse.x - mouse.sx) * 0.12; mouse.sy += (mouse.y - mouse.sy) * 0.12;
      ctx.clearRect(0, 0, w, h);
      const rows = Math.floor(h / 15);
      const dark = matchMedia("(prefers-color-scheme: dark)").matches;
      const rgb = dark ? "191,214,168" : "31,58,43";
      for (let i = 0; i < rows; i++) {
        const y = 40 + i * 15; ctx.beginPath();
        for (let x = 0; x <= w; x += 8) { const yy = y - height(x, y); x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); }
        ctx.strokeStyle = `rgba(${rgb},${0.12 + (i / rows) * 0.3})`; ctx.lineWidth = 1.1; ctx.stroke();
      }
      if (pts.length) {
        ctx.beginPath(); pts.forEach((p, i) => { const yy = p.y - height(p.x, p.y) * 0.4; i ? ctx.lineTo(p.x, yy) : ctx.moveTo(p.x, yy); });
        ctx.strokeStyle = "#D9731A"; ctx.lineWidth = 2.5; ctx.setLineDash([8, 6]); ctx.lineDashOffset = -t * 60; ctx.stroke(); ctx.setLineDash([]);
        pts.forEach((p) => { const yy = p.y - height(p.x, p.y) * 0.4; ctx.beginPath(); ctx.arc(p.x, yy, 5, 0, 7); ctx.fillStyle = "#D9731A"; ctx.fill(); ctx.strokeStyle = dark ? "#14201A" : "#F1F3E8"; ctx.lineWidth = 2; ctx.stroke(); });
      }
      raf = requestAnimationFrame(draw);
    };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; if (mouse.sx < 0) { mouse.sx = mouse.x; mouse.sy = mouse.y; } };
    const click = () => { pts.push({ x: mouse.x, y: mouse.y }); if (pts.length > 9) pts.shift(); };
    fit(); draw();
    addEventListener("resize", fit); cv.addEventListener("pointermove", move); cv.addEventListener("click", click);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit); cv.removeEventListener("pointermove", move); cv.removeEventListener("click", click); };
  }, []);
  return <canvas ref={ref} className="ridge" aria-hidden="true" />;
}
