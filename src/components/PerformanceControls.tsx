import { useDashboardStore } from '../store/useDashboardStore';
import { Activity, Play, Square, Zap, Timer, History, LogIn, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect, useState } from 'react';

interface PerformanceControlsProps {
  isSidebarOpen?: boolean;
}

export function PerformanceControls({ isSidebarOpen = true }: PerformanceControlsProps) {
  const { 
    isAnalyzing, 
    startAnalysis, 
    stopAnalysis, 
    benchmarkMode, 
    startBenchmark, 
    benchmarkProgress,
    lastBenchmark,
    performanceScore,
    replayMode,
    setReplayMode
  } = useDashboardStore();

  return (
    <div className={`flex ${isSidebarOpen ? 'flex-wrap' : 'flex-col'} items-center gap-4 p-4 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl`}>
      {/* Performance Score Badge */}
      {isSidebarOpen && (
        <div className={`flex items-center ${isSidebarOpen ? 'gap-3 px-4 py-2' : 'flex-col gap-1 p-2'} bg-white/5 rounded-2xl border border-white/10 w-full`}>
          <div className="flex flex-col items-center">
            <span className="text-[8px] uppercase tracking-widest text-white/40 font-bold">Perf Score</span>
            <span className={`text-xl font-black tracking-tighter italic ${
              performanceScore > 80 ? 'text-green-500' : performanceScore > 50 ? 'text-yellow-500' : 'text-axiom-red'
            }`}>
              {performanceScore}
            </span>
          </div>
          {isSidebarOpen && <div className="h-8 w-px bg-white/10" />}
          <Activity size={16} className={performanceScore > 80 ? 'text-green-500' : 'text-axiom-red'} />
        </div>
      )}

      {/* Analysis Mode Toggle */}
      <button
        onClick={isAnalyzing ? stopAnalysis : startAnalysis}
        disabled={benchmarkMode || replayMode}
        title={isAnalyzing ? 'Stop Analysis' : 'Start Analysis'}
        className={`flex items-center justify-center gap-2 ${isSidebarOpen ? 'px-4 py-3 w-auto' : 'p-3 w-full'} rounded-2xl transition-all font-black uppercase tracking-widest text-[10px] border ${
          isAnalyzing 
            ? 'bg-axiom-red border-axiom-red text-white shadow-[0_0_20px_rgba(189,7,28,0.3)] animate-pulse' 
            : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
        } disabled:opacity-30 disabled:cursor-not-allowed`}
      >
        {isAnalyzing ? <Square size={14} fill="white" /> : <Activity size={14} />}
        {isSidebarOpen && (isAnalyzing ? 'Stop Analysis' : 'Start Analysis')}
      </button>

      {/* Benchmark Mode */}
      <button
        onClick={startBenchmark}
        disabled={isAnalyzing || benchmarkMode || replayMode}
        title={benchmarkMode ? `Benchmarking ${benchmarkProgress}%` : 'Run Benchmark'}
        className={`flex items-center justify-center gap-2 ${isSidebarOpen ? 'px-4 py-3 w-auto' : 'p-3 w-full'} rounded-2xl transition-all font-black uppercase tracking-widest text-[10px] border ${
          benchmarkMode 
            ? 'bg-yellow-500 border-yellow-500 text-black' 
            : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
        } disabled:opacity-30 disabled:cursor-not-allowed relative overflow-hidden`}
      >
        {benchmarkMode && (
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${benchmarkProgress}%` }}
            className="absolute inset-0 bg-white/20 pointer-events-none"
          />
        )}
        <Zap size={14} fill={benchmarkMode ? "black" : "none"} />
        {isSidebarOpen && (benchmarkMode ? `Benchmarking ${benchmarkProgress}%` : 'Run Benchmark')}
      </button>

      {/* Replay Mode Toggle */}
      <button
        onClick={() => setReplayMode(!replayMode)}
        disabled={isAnalyzing || benchmarkMode}
        title={replayMode ? 'Exit Replay' : 'Replay Mode'}
        className={`flex items-center justify-center gap-2 ${isSidebarOpen ? 'px-4 py-3 w-auto' : 'p-3 w-full'} rounded-2xl transition-all font-black uppercase tracking-widest text-[10px] border ${
          replayMode 
            ? 'bg-blue-500 border-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]' 
            : 'bg-white/5 border-white/10 text-white/60 hover:bg-white/10 hover:text-white'
        } disabled:opacity-30 disabled:cursor-not-allowed`}
      >
        {replayMode ? <History size={14} /> : <Play size={14} />}
        {isSidebarOpen && (replayMode ? 'Exit Replay' : 'Replay Mode')}
      </button>

      {/* Last Benchmark Result Mini */}
      <AnimatePresence>
        {lastBenchmark && !benchmarkMode && isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="hidden xl:flex items-center gap-3 px-4 py-2 bg-white/5 rounded-2xl border border-white/10"
          >
            <div className="flex flex-col">
              <span className="text-[8px] uppercase tracking-widest text-white/40 font-bold">Last Tier</span>
              <span className="text-xl font-black text-axiom-red italic">{lastBenchmark.tier}</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[8px] uppercase tracking-widest text-white/40 font-bold">Score</span>
              <span className="text-xs font-bold text-white/80">{lastBenchmark.score}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
