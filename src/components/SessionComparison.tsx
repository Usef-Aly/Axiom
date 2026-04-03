import React, { useState } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { GitCompare, X, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AnalysisSession } from '../types';

export function SessionComparison() {
  const { sessions, isComparing, setComparing, compareSessionIds, setCompareSessions } = useDashboardStore();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const handleToggleSession = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    } else if (selectedIds.length < 2) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const startComparison = () => {
    if (selectedIds.length === 2) {
      setCompareSessions([selectedIds[0], selectedIds[1]]);
      setComparing(true);
    }
  };

  const session1 = sessions.find(s => s.id === compareSessionIds?.[0]);
  const session2 = sessions.find(s => s.id === compareSessionIds?.[1]);

  const getDiff = (val1: number, val2: number, inverse = false) => {
    const diff = val2 - val1;
    const percent = (diff / val1) * 100;
    const isBetter = inverse ? diff < 0 : diff > 0;
    
    return {
      diff: diff.toFixed(2),
      percent: percent.toFixed(1),
      isBetter,
      icon: diff === 0 ? <Minus size={10} /> : isBetter ? <TrendingUp size={10} /> : <TrendingDown size={10} />
    };
  };

  if (isComparing && session1 && session2) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-oled-black/90 backdrop-blur-2xl"
      >
        <div className="w-full max-w-4xl bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col gap-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <GitCompare className="text-axiom-red" />
              <h2 className="text-2xl font-black italic uppercase tracking-tighter">Session <span className="text-axiom-red">Comparison</span></h2>
            </div>
            <button 
              onClick={() => setComparing(false)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {/* Session 1 */}
            <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Baseline Session</span>
              <h3 className="text-lg font-bold text-white/80">{session1.id.toUpperCase()}</h3>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs"><span className="text-white/40">Score</span><span className="font-bold">{session1.summary.score}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">FPS</span><span className="font-bold">{session1.summary.avgFps.toFixed(1)}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">Memory</span><span className="font-bold">{session1.summary.avgMemory.toFixed(1)}%</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">Latency</span><span className="font-bold">{session1.summary.avgLatency.toFixed(1)}ms</span></div>
              </div>
            </div>

            {/* Comparison Metrics */}
            <div className="flex flex-col gap-4 justify-center">
              {[
                { label: 'Score', d: getDiff(session1.summary.score, session2.summary.score) },
                { label: 'FPS', d: getDiff(session1.summary.avgFps, session2.summary.avgFps) },
                { label: 'Memory', d: getDiff(session1.summary.avgMemory, session2.summary.avgMemory, true) },
                { label: 'Latency', d: getDiff(session1.summary.avgLatency, session2.summary.avgLatency, true) },
              ].map(item => (
                <div key={item.label} className="flex flex-col items-center gap-1">
                  <span className="text-[8px] font-black uppercase tracking-widest text-white/30">{item.label} Delta</span>
                  <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-black ${
                    item.d.isBetter ? 'bg-green-500/20 text-green-500' : 'bg-axiom-red/20 text-axiom-red'
                  }`}>
                    {item.d.icon}
                    {item.d.percent}%
                  </div>
                </div>
              ))}
            </div>

            {/* Session 2 */}
            <div className="flex flex-col gap-4 p-6 bg-white/5 rounded-2xl border border-white/10">
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Target Session</span>
              <h3 className="text-lg font-bold text-white/80">{session2.id.toUpperCase()}</h3>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs"><span className="text-white/40">Score</span><span className="font-bold">{session2.summary.score}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">FPS</span><span className="font-bold">{session2.summary.avgFps.toFixed(1)}</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">Memory</span><span className="font-bold">{session2.summary.avgMemory.toFixed(1)}%</span></div>
                <div className="flex justify-between text-xs"><span className="text-white/40">Latency</span><span className="font-bold">{session2.summary.avgLatency.toFixed(1)}ms</span></div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <button 
              onClick={() => setComparing(false)}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all"
            >
              Close Comparison
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl flex flex-col gap-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GitCompare size={18} className="text-white/40" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/80">Session Comparison</h3>
        </div>
        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
          {selectedIds.length}/2 Selected
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {sessions.slice(0, 5).map(session => (
          <button
            key={session.id}
            onClick={() => handleToggleSession(session.id)}
            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
              selectedIds.includes(session.id) 
                ? 'bg-axiom-red/20 border-axiom-red/50 text-white' 
                : 'bg-white/5 border-white/10 text-white/40 hover:bg-white/10'
            }`}
          >
            <div className="flex flex-col items-start">
              <span className="text-[10px] font-black uppercase tracking-widest">{session.id.toUpperCase()}</span>
              <span className="text-[8px] font-bold opacity-60">{new Date(session.startTime).toLocaleTimeString()}</span>
            </div>
            <div className="text-xs font-black italic">{session.summary.score}</div>
          </button>
        ))}
      </div>

      <button
        onClick={startComparison}
        disabled={selectedIds.length !== 2}
        className="w-full py-3 bg-axiom-red hover:bg-axiom-red/80 disabled:opacity-30 disabled:cursor-not-allowed rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all text-white shadow-[0_0_20px_rgba(189,7,28,0.2)]"
      >
        Compare Selected
      </button>
    </div>
  );
}
