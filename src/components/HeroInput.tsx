"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

interface HeroInputProps {
  onScan: (url: string) => void;
  isScanning: boolean;
}

const loadingSteps = [
  "[OK] SSL Handshake established",
  "[OK] DOM Tree parsed",
  "[OK] Technographic Fingerprint identified: [ESF/Proprietary]",
  "[OK] Generating Outreach Architecture..."
];

export default function HeroInput({ onScan, isScanning }: HeroInputProps) {
  const [url, setUrl] = useState("");
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);

  useEffect(() => {
    if (isScanning) {
      setVisibleLogs([]);
      let i = 0;
      const interval = setInterval(() => {
        setVisibleLogs((prev) => {
          if (i < loadingSteps.length) {
            return [...prev, loadingSteps[i]];
          }
          return prev;
        });
        i++;
        if (i >= loadingSteps.length) clearInterval(interval);
      }, 800);
      return () => clearInterval(interval);
    } else {
      setVisibleLogs([]);
    }
  }, [isScanning]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onScan(url.trim());
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] z-10 relative px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="text-center mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          <span>LeadSync Architect Agent</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
          Initialize <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-500">Lead Scan</span>
        </h1>
        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto">
          Enter a target company URL. Our AI will map their technical blueprint and synthesize a hyper-personalized outreach script in seconds.
        </p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-full max-w-xl relative group"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex flex-col sm:flex-row items-center bg-zinc-950 border border-zinc-800 rounded-2xl p-2 shadow-2xl overflow-hidden">
          {isScanning ? (
            <div className="w-full px-4 py-4 flex flex-col items-start justify-center bg-transparent text-violet-400 font-mono text-xs sm:text-sm tracking-wider min-h-[56px]">
              {visibleLogs.map((log, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="mb-1 last:mb-0 text-left w-full"
                >
                  {log}
                </motion.div>
              ))}
            </div>
          ) : (
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example-startup.com"
              disabled={isScanning}
              required
              className="w-full bg-transparent text-white px-4 py-4 outline-none placeholder:text-zinc-600 disabled:opacity-50"
            />
          )}
          {!isScanning && (
            <button
              type="submit"
              disabled={isScanning || !url}
              className="bg-violet-600 hover:bg-violet-500 text-white p-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shrink-0 w-full sm:w-auto mt-2 sm:mt-0"
            >
              <ArrowRight className="w-6 h-6" />
            </button>
          )}
        </div>
      </motion.form>
    </div>
  );
}
