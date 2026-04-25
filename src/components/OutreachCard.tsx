"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Mail, Cpu, AlertTriangle, CheckCircle, Copy, Check, FileDown } from "lucide-react";

export interface ScanResult {
  blueprint: {
    techStack: string[];
    techDebt: string;
    triggerEvents: string[];
  };
  script: string;
}

interface OutreachCardProps {
  data: ScanResult | null;
}

export default function OutreachCard({ data }: OutreachCardProps) {
  const [tone, setTone] = useState("Technical Peer");
  const [copied, setCopied] = useState(false);

  if (!data) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(data.script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 px-4 py-20 z-10 relative">
      
      {/* Technical Blueprint Panel */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="glass-panel rounded-2xl p-8 flex flex-col gap-6"
      >
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <Cpu className="w-6 h-6 text-violet-400" />
          <h2 className="text-2xl font-bold text-white">Technical Blueprint</h2>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-semibold mb-3">Detected Stack</h3>
          <div className="flex flex-wrap gap-2">
            {data.blueprint.techStack.map((tech) => (
              <span key={tech} className="px-3 py-1 bg-violet-500/10 text-violet-300 rounded-md text-sm font-mono border border-violet-500/20 flex items-center gap-2">
                <CheckCircle className="w-3 h-3 text-emerald-400" />
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-semibold mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            Vulnerabilities / Tech Debt
          </h3>
          <p className="text-zinc-300 text-sm leading-relaxed bg-white/5 p-4 rounded-lg font-mono">
            {data.blueprint.techDebt}
          </p>
        </div>

        <div>
          <h3 className="text-sm uppercase tracking-wider text-zinc-500 font-semibold mb-3">Trigger Events</h3>
          <ul className="space-y-2">
            {data.blueprint.triggerEvents.map((event, idx) => (
              <li key={idx} className="text-zinc-300 text-sm flex items-start gap-2">
                <span className="text-violet-500 mt-1">●</span>
                {event}
              </li>
            ))}
          </ul>
        </div>

        {/* Export Button */}
        <div className="mt-auto pt-4 border-t border-white/5">
          <button onClick={handleExport} className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium">
            <FileDown className="w-4 h-4" />
            Export as Technical Brief (PDF)
          </button>
        </div>
      </motion.div>

      {/* Outreach Script Panel */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass-panel rounded-2xl p-8 flex flex-col gap-6 relative overflow-hidden"
      >
        {/* Subtle glow effect inside the card */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4 relative z-10">
          <div className="flex items-center gap-3">
            <Mail className="w-6 h-6 text-fuchsia-400" />
            <h2 className="text-2xl font-bold text-white">Synthesized Pitch</h2>
          </div>
          
          {/* Persona Toggle */}
          <div className="flex items-center bg-zinc-900 rounded-lg p-1 border border-zinc-800">
            {["Aggressive Sales", "Technical Peer", "Founder-to-Founder"].map((t) => (
              <button
                key={t}
                onClick={() => setTone(t)}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                  tone === t ? "bg-zinc-800 text-white font-medium" : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex flex-col relative z-10">
          <div className="bg-zinc-950/50 rounded-lg p-6 border border-zinc-800 flex-1 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4 text-zinc-500 border-b border-zinc-800/50 pb-4">
              <Terminal className="w-4 h-4" />
              <span className="text-xs font-mono">outreach_sequence_{tone.toLowerCase().replace(/ /g, '_')}.txt</span>
            </div>
            <pre className="text-zinc-300 font-mono text-sm whitespace-pre-wrap leading-relaxed">
              {data.script}
            </pre>
            
            {/* Toast Notification */}
            <AnimatePresence>
              {copied && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-4 right-4 bg-violet-600 text-white text-xs px-3 py-1.5 rounded-md flex items-center gap-2 shadow-lg"
                >
                  <Check className="w-3 h-3" />
                  Copied to Clipboard
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button 
            onClick={handleCopy}
            className="mt-6 w-full py-3 flex items-center justify-center gap-2 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white rounded-xl font-semibold shadow-lg transition-all active:scale-[0.98]"
          >
            {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
            {copied ? "Copied!" : "Copy to Clipboard"}
          </button>
        </div>
      </motion.div>

    </div>
  );
}
