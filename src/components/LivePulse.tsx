import { motion } from 'motion/react';

export function LivePulse() {
  return (
    <div className="flex items-center gap-3 px-4 py-2 border border-white/10 rounded-full bg-white/5 backdrop-blur-md">
      <div className="relative flex h-3 w-3">
        <motion.span
          animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inline-flex h-full w-full rounded-full bg-axiom-red opacity-75"
        />
        <span className="relative inline-flex rounded-full h-3 w-3 bg-axiom-red" />
      </div>
      <span className="text-xs font-medium tracking-widest uppercase text-white/70">
        Live Stream Active
      </span>
    </div>
  );
}
