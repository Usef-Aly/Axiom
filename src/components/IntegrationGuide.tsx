import React, { useState } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { Code, Copy, Check, Terminal, ArrowRight, Shield } from 'lucide-react';
import { motion } from 'motion/react';

export const IntegrationGuide = () => {
  const { activeProject } = useDashboardStore();
  const [copied, setCopied] = useState(false);

  if (!activeProject) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white/5 border border-white/10 rounded-2xl">
        <Code className="w-12 h-12 text-white/20 mb-4" />
        <h3 className="text-xl font-bold mb-2">No Project Selected</h3>
        <p className="text-white/60 max-w-md">
          Select or create a project to get your integration script and start tracking performance.
        </p>
      </div>
    );
  }

  const scriptTag = `<script 
  src="axiom-tracker.js" 
  data-api-key="${activeProject.apiKey}"
  async
></script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(scriptTag);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1">Integration Guide</h2>
          <p className="text-white/60">Connect your website to Axiom in seconds.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#bd071c]/10 border border-[#bd071c]/20 rounded-full">
          <Shield className="w-3 h-3 text-[#bd071c]" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#bd071c]">Production Ready</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#bd071c]/20 flex items-center justify-center">
                <Terminal className="w-4 h-4 text-[#bd071c]" />
              </div>
              <h3 className="font-bold">Embed Script</h3>
            </div>
            <p className="text-sm text-white/60 mb-4">
              Add this script tag to the <code className="text-[#bd071c]">&lt;head&gt;</code> of your website. 
              It will automatically collect Web Vitals, performance metrics, and JavaScript errors.
            </p>
            <div className="relative group">
              <pre className="p-4 bg-black rounded-xl border border-white/10 text-xs font-mono text-white/80 overflow-x-auto">
                {scriptTag}
              </pre>
              <button
                onClick={handleCopy}
                className="absolute top-2 right-2 p-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors"
                title="Copy to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Code className="w-4 h-4 text-blue-500" />
              </div>
              <h3 className="font-bold">API Key</h3>
            </div>
            <div className="flex items-center justify-between p-3 bg-black rounded-xl border border-white/10">
              <code className="text-sm font-mono text-blue-400">{activeProject.apiKey}</code>
              <button
                onClick={() => {
                  navigator.clipboard.writeText(activeProject.apiKey);
                  setCopied(true);
                  setTimeout(() => setCopied(false), 2000);
                }}
                className="p-1 hover:bg-white/10 rounded transition-colors"
              >
                <Copy className="w-3 h-3" />
              </button>
            </div>
            <p className="text-[10px] text-white/40 mt-3 italic">
              Keep this key secret. It identifies your project and authorizes telemetry data.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="p-6 bg-white/5 border border-white/10 rounded-2xl">
            <h3 className="font-bold mb-4">What's Collected?</h3>
            <ul className="space-y-3">
              {[
                { label: 'Web Vitals', desc: 'LCP, FID, CLS, and FCP metrics.' },
                { label: 'Error Tracking', desc: 'Runtime JS errors and promise rejections.' },
                { label: 'Network Info', desc: 'TTFB, Load Time, and Connection Speed.' },
                { label: 'User Context', desc: 'Browser, OS, and URL metadata.' },
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#bd071c] mt-1.5" />
                  <div>
                    <p className="text-sm font-bold">{item.label}</p>
                    <p className="text-xs text-white/40">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 bg-[#bd071c]/5 border border-[#bd071c]/20 rounded-2xl">
            <h3 className="font-bold mb-2">Need Help?</h3>
            <p className="text-sm text-white/60 mb-4">
              Check our documentation for advanced configuration, custom events, and team management.
            </p>
            <button className="flex items-center gap-2 text-sm font-bold text-[#bd071c] hover:underline">
              View Documentation <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
