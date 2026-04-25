"use client";

import { useState, useEffect, useRef } from "react";
import HeroInput from "@/components/HeroInput";
import BlueprintVisual from "@/components/BlueprintVisual";
import OutreachCard, { ScanResult } from "@/components/OutreachCard";

export default function Home() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isScanning && scanResult) {
      const timer = setTimeout(() => {
        const startY = window.scrollY;
        const endY = document.documentElement.scrollHeight - window.innerHeight;
        const distance = endY - startY;
        const duration = 6000; // 6 seconds
        let startTime: number | null = null;

        const animation = (currentTime: number) => {
          if (startTime === null) startTime = currentTime;
          const timeElapsed = currentTime - startTime;
          const progress = Math.min(timeElapsed / duration, 1);
          
          // Smooth easeInOutQuad easing
          const ease = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

          window.scrollTo(0, startY + distance * ease);

          if (timeElapsed < duration) {
            requestAnimationFrame(animation);
          }
        };

        requestAnimationFrame(animation);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isScanning, scanResult]);

  const handleScan = async (url: string) => {
    setIsScanning(true);
    setScanResult(null);

    try {
      // Simulate checking URL validity
      let validUrl = url;
      if (!/^https?:\/\//i.test(url)) {
        validUrl = "https://" + url;
      }

      const response = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: validUrl }),
      });

      if (!response.ok) throw new Error("Scan failed");

      const data = await response.json();
      setScanResult(data);
    } catch (error) {
      console.error("Error during scan:", error);
      // Fallback/Error handling here
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroInput onScan={handleScan} isScanning={isScanning} />

      {/* Blueprint Visual & Output Cards (shown only after scan) */}
      {scanResult && (
        <div ref={resultRef}>
          <BlueprintVisual techStack={scanResult.blueprint.techStack} />
          <div className="relative z-20 bg-zinc-950/80 backdrop-blur-xl mt-[-50vh] min-h-[50vh] flex items-center">
            <OutreachCard data={scanResult} />
          </div>
        </div>
      )}
    </main>
  );
}
