"use client";

import { useEffect, useRef } from "react";

interface Hexagon {
  cx: number;
  cy: number;
  hoverAlpha: number;
}

export default function HexGrid() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let hexes: Hexagon[] = [];
    const r = 30; // Radius of hexagon
    const w = Math.sqrt(3) * r;
    const h = 2 * r;
    const xOffset = w;
    const yOffset = 1.5 * r;

    let mouseX = -1000;
    let mouseY = -1000;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initHexes();
    };

    const initHexes = () => {
      hexes = [];
      const cols = Math.ceil(canvas.width / xOffset) + 1;
      const rows = Math.ceil(canvas.height / yOffset) + 1;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const cx = col * xOffset + (row % 2 === 1 ? xOffset / 2 : 0);
          const cy = row * yOffset;
          hexes.push({ cx, cy, hoverAlpha: 0 });
        }
      }
    };

    const drawHexagon = (cx: number, cy: number, alpha: number) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 180) * (60 * i - 30);
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();

      // Stroke
      const baseAlpha = 0.1;
      const hoverAlpha = 0.8;
      const currentStrokeAlpha = baseAlpha + (hoverAlpha - baseAlpha) * alpha;
      ctx.strokeStyle = `rgba(139, 92, 246, ${currentStrokeAlpha})`;
      ctx.lineWidth = 1;

      // Glow & Fill
      if (alpha > 0) {
        ctx.shadowBlur = 20 * alpha;
        ctx.shadowColor = `rgba(139, 92, 246, ${alpha})`;
        
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        gradient.addColorStop(0, `rgba(139, 92, 246, ${0.2 * alpha})`);
        gradient.addColorStop(1, `rgba(139, 92, 246, 0)`);
        ctx.fillStyle = gradient;
        ctx.fill();
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.stroke();
    };

    let lastTime = performance.now();

    const animate = (time: number) => {
      const deltaTime = time - lastTime;
      lastTime = time;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const hex of hexes) {
        const dx = mouseX - hex.cx;
        const dy = mouseY - hex.cy;
        const distance = Math.sqrt(dx * dx + dy * dy);

        // If mouse is near, increase alpha rapidly, else fade out slowly (500ms to fade out = 1 / 500 per ms)
        if (distance < r * 1.5) {
          hex.hoverAlpha = Math.min(hex.hoverAlpha + deltaTime / 100, 1);
        } else {
          hex.hoverAlpha = Math.max(hex.hoverAlpha - deltaTime / 500, 0);
        }

        drawHexagon(hex.cx, hex.cy, hex.hoverAlpha);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    resize();
    lastTime = performance.now();
    animate(lastTime);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
}
