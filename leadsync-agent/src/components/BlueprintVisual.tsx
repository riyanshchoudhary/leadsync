"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

interface TechNode {
  name: string;
  x: number;
  y: number;
}

export default function BlueprintVisual({ techStack = [] }: { techStack?: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas dimensions
    const updateSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    // Generate random nodes for the neural network
    const nodes: TechNode[] = Array.from({ length: 20 }).map((_, i) => ({
      name: techStack[i % techStack.length] || `Node ${i}`,
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
    }));

    let progress = 0;

    // 1. Create a timeline that ties "Assembly" to Scroll
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrubbing
        onUpdate: (self) => {
          progress = self.progress;
          drawNetwork(progress);
        }
      }
    });

    // Animate the text elements
    tl.from(".blueprint-part", {
      opacity: 0,
      scale: 0.5,
      z: -500,
      stagger: 0.1,
      ease: "power2.out"
    });

    const drawNetwork = (p: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate how many nodes to show based on progress
      const visibleNodesCount = Math.max(1, Math.floor(nodes.length * p));
      const visibleNodes = nodes.slice(0, visibleNodesCount);

      // Draw connections
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(139, 92, 246, ${0.1 + p * 0.3})`; // Violet color

      for (let i = 0; i < visibleNodes.length; i++) {
        for (let j = i + 1; j < visibleNodes.length; j++) {
          const dx = visibleNodes[i].x - visibleNodes[j].x;
          const dy = visibleNodes[i].y - visibleNodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 300) {
            ctx.beginPath();
            ctx.moveTo(visibleNodes[i].x, visibleNodes[i].y);
            ctx.lineTo(visibleNodes[j].x, visibleNodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (let i = 0; i < visibleNodes.length; i++) {
        const node = visibleNodes[i];
        
        // Glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#8B5CF6";
        
        ctx.beginPath();
        ctx.arc(node.x, node.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#A78BFA";
        ctx.fill();

        ctx.shadowBlur = 0;

        // Draw tech name if it's one of the main tech stack items
        if (i < techStack.length) {
          ctx.font = "14px monospace";
          ctx.fillStyle = `rgba(255, 255, 255, ${p})`;
          ctx.fillText(node.name, node.x + 10, node.y + 5);
        }
      }
    };

    // Initial draw
    drawNetwork(0);

    return () => {
      window.removeEventListener("resize", updateSize);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [techStack]);

  return (
    <div id="blueprint-section" ref={containerRef} className="h-[200vh] relative z-10">
      <canvas 
        ref={canvasRef} 
        className="sticky top-0 w-full h-screen pointer-events-none" 
      />
      
      {/* Scroll content overlay */}
      <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
        <div className="sticky top-1/2 -translate-y-1/2 flex flex-wrap gap-4 justify-center max-w-4xl p-8">
          {techStack.map((tech, idx) => (
            <div 
              key={idx} 
              className="blueprint-part glass-panel px-6 py-3 rounded-lg text-violet-200 font-mono text-lg"
            >
              {tech}
            </div>
          ))}
          {techStack.length === 0 && (
            <div className="blueprint-part glass-panel px-6 py-3 rounded-lg text-violet-200 font-mono text-lg">
              Awaiting Tech Stack...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
