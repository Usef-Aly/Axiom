import { useDashboardStore } from '../store/useDashboardStore';
import { Play, Pause } from 'lucide-react';
import { motion } from 'motion/react';

export function StreamControls() {
  const { isPaused, setPaused, speed, setSpeed } = useDashboardStore();

  const speeds = [0.5, 1, 2, 4];

  return (
    <div className="flex flex-wrap items-center gap-4 p-4 border border-white/10 rounded-2xl bg-white/5 backdrop-blur-xl">
      <div className="flex items-center gap-2">
        <button
          onClick={() => setPaused(!isPaused)}
          className="p-3 rounded-full bg-axiom-red hover:bg-axiom-red/80 transition-colors"
        >
          {isPaused ? <Play size={20} fill="white" /> : <Pause size={20} fill="white" />}
        </button>
        <span className="text-xs font-bold uppercase tracking-widest text-white/60">
          {isPaused ? 'Paused' : 'Streaming'}
        </span>
      </div>

      <div className="h-8 w-px bg-white/10 mx-2 hidden md:block" />

      <div className="flex items-center gap-2">
        <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Speed</span>
        <div className="flex bg-white/5 rounded-lg p-1">
          {speeds.map((s) => (
            <button
              key={s}
              onClick={() => setSpeed(s)}
              className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
                speed === s ? 'bg-axiom-red text-white' : 'text-white/40 hover:text-white'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
