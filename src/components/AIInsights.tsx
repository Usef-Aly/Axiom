/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: AI-powered performance insights component.
 */
import { useState, useEffect, useMemo } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { Sparkles, Brain, AlertCircle, TrendingUp, Zap, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function AIInsights() {
  const { simulationPhase, simulationMessage } = useDashboardStore();
  const [insight, setInsight] = useState<string>("Analyzing telemetry patterns...");
  const [isLoading, setIsLoading] = useState(false);

  const generateInsight = useMemo(() => {
    const phaseInsights: Record<string, string[]> = {
      stable: [
        "NOMINAL: System stability is within optimal parameters. No immediate action required.",
        "STABILITY: Resource utilization is balanced across all monitored nodes.",
        "PERFORMANCE: Latency is consistent with baseline performance expectations."
      ],
      spike: [
        "CRITICAL: Sudden resource contention detected in primary worker threads.",
        "MEMORY: Memory allocation spike observed. Potential memory leak detected.",
        "PERFORMANCE: Frame rate dropped significantly. Investigating UI thread blocking."
      ],
      degradation: [
        "WARNING: Gradual system degradation observed. Metrics trending downward.",
        "STABILITY: Network instability detected. Packet loss may be impacting sync.",
        "MEMORY: Memory usage is climbing steadily. Monitoring for potential OOM errors."
      ],
      recovery: [
        "NOMINAL: System state normalizing. Recovery procedures are active and effective.",
        "STABILITY: Performance metrics are returning to baseline levels.",
        "PERFORMANCE: Resource contention resolved. Monitoring for secondary ripples."
      ]
    };

    const options = phaseInsights[simulationPhase] || phaseInsights.stable;
    return options[Math.floor(Math.random() * options.length)];
  }, [simulationPhase]);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setInsight(generateInsight);
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, [generateInsight]);

  return (
    <div className="p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl flex flex-col gap-4 relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <Brain size={80} className="text-[#bd071c]" />
      </div>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-[#bd071c]/20 rounded-lg">
            <Sparkles size={16} className="text-[#bd071c]" />
          </div>
          <h3 className="text-xs font-bold uppercase tracking-widest text-white/80">Axiom AI Insights</h3>
          {isLoading && (
            <motion.div 
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="h-1.5 w-1.5 rounded-full bg-[#bd071c]"
            />
          )}
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-[#bd071c]/10 border border-[#bd071c]/20 rounded-full">
          <Activity size={10} className="text-[#bd071c]" />
          <span className="text-[8px] font-black uppercase tracking-widest text-[#bd071c]">{simulationPhase}</span>
        </div>
      </div>

      <div className="min-h-[60px] flex items-center">
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-2"
            >
              <div className="w-1 h-1 bg-[#bd071c] rounded-full animate-bounce" />
              <div className="w-1 h-1 bg-[#bd071c] rounded-full animate-bounce [animation-delay:0.2s]" />
              <div className="w-1 h-1 bg-[#bd071c] rounded-full animate-bounce [animation-delay:0.4s]" />
            </motion.div>
          ) : (
            <motion.p
              key={insight}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-sm text-white/70 leading-relaxed font-medium italic"
            >
              "{insight}"
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-2 pt-4 border-t border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-1.5 h-1.5 rounded-full ${simulationPhase === 'stable' ? 'bg-green-500' : 'bg-[#bd071c]'} animate-pulse`} />
          <span className="text-[9px] uppercase tracking-widest font-bold text-white/40">
            {simulationMessage}
          </span>
        </div>
        <button className="text-[9px] uppercase tracking-widest font-bold text-[#bd071c] hover:underline">
          View Logs
        </button>
      </div>
    </div>
  );
}
