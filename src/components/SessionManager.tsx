import { useDashboardStore } from '../store/useDashboardStore';
import { History, Trash2, TrendingUp, Activity, Zap, Play, Pause, SkipBack, SkipForward, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useShallow } from 'zustand/react/shallow';
import { toast } from 'sonner';

export function SessionManager() {
  const { 
    sessions, 
    deleteSession, 
    replayMode, 
    setReplayMode, 
    replayIndex, 
    setReplayIndex,
    isAnalyzing,
    shareSession
  } = useDashboardStore(useShallow((state) => ({
    sessions: state.sessions,
    deleteSession: state.deleteSession,
    replayMode: state.replayMode,
    setReplayMode: state.setReplayMode,
    replayIndex: state.replayIndex,
    setReplayIndex: state.setReplayIndex,
    isAnalyzing: state.isAnalyzing,
    shareSession: state.shareSession
  })));

  const handleShare = async (id: string) => {
    try {
      const shareId = await shareSession(id);
      const url = `${window.location.origin}?session=${shareId}`;
      await navigator.clipboard.writeText(url);
      toast.success('Share Link Copied', {
        description: 'The session link has been copied to your clipboard.',
      });
    } catch (error) {
      console.error('Sharing failed:', error);
      toast.error('Sharing Failed', {
        description: 'Could not generate share link.',
      });
    }
  };

  const activeSession = sessions[0]; // For now, just show the latest session's summary

  if (replayMode) {
    const currentSession = sessions[0]; // Replaying the latest session for now
    if (!currentSession) return null;
    
    // Flatten all points for replay
    const allPoints = currentSession.data.FPS; // Replay based on FPS timeline
    const maxIndex = allPoints.length - 1;

    return (
      <div className="p-6 border border-blue-500/30 rounded-3xl bg-blue-500/5 backdrop-blur-xl flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Play size={16} className="text-blue-500" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-500/80">Replay Mode Active</h3>
          </div>
          <span className="text-[10px] font-bold text-blue-500/40 uppercase tracking-widest">
            Frame {replayIndex + 1} / {maxIndex + 1}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setReplayIndex(Math.max(0, replayIndex - 1))}
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <SkipBack size={16} />
          </button>
          
          <input 
            type="range" 
            min="0" 
            max={maxIndex} 
            value={replayIndex}
            onChange={(e) => setReplayIndex(parseInt(e.target.value))}
            className="flex-1 accent-blue-500 h-1 bg-white/10 rounded-full appearance-none cursor-pointer"
          />

          <button 
            onClick={() => setReplayIndex(Math.min(maxIndex, replayIndex + 1))}
            className="p-2 bg-white/5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <SkipForward size={16} />
          </button>
        </div>

        <button 
          onClick={() => setReplayMode(false)}
          className="w-full py-2 bg-blue-500/20 hover:bg-blue-500/30 border border-blue-500/30 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all text-blue-500"
        >
          Exit Replay
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <History size={18} className="text-white/40" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/80">Session History</h3>
        </div>
        {isAnalyzing && (
          <div className="flex items-center gap-2 px-2 py-1 bg-axiom-red/20 rounded-lg border border-axiom-red/30 animate-pulse">
            <div className="h-1.5 w-1.5 rounded-full bg-axiom-red" />
            <span className="text-[8px] font-black uppercase tracking-widest text-axiom-red">Recording...</span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence mode="popLayout">
          {sessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center gap-3 opacity-30">
              <Activity size={32} />
              <p className="text-[10px] font-bold uppercase tracking-widest">No sessions recorded</p>
            </div>
          ) : (
            sessions.map((session) => (
              <motion.div 
                key={session.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="p-4 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-4 group hover:border-white/20 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">
                      Session {session.id.toUpperCase()}
                    </span>
                    <span className="text-[8px] text-white/30 font-bold uppercase tracking-widest">
                      {new Date(session.startTime).toLocaleTimeString()} &bull; {Math.round((session.endTime - session.startTime) / 1000)}s
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className={`px-2 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ${
                      session.summary.score > 80 ? 'bg-green-500/20 text-green-500' : 'bg-axiom-red/20 text-axiom-red'
                    }`}>
                      {session.summary.score}
                    </div>
                    <button 
                      onClick={() => deleteSession(session.id)}
                      className="p-2 text-white/20 hover:text-axiom-red transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'FPS', val: session.summary.avgFps.toFixed(0) },
                    { label: 'MEM', val: session.summary.avgMemory.toFixed(0) + 'MB' },
                    { label: 'LAT', val: session.summary.avgLatency.toFixed(0) + 'ms' },
                  ].map(stat => (
                    <div key={stat.label} className="bg-white/5 p-2 rounded-xl flex flex-col items-center">
                      <span className="text-[7px] font-bold text-white/30 uppercase tracking-widest">{stat.label}</span>
                      <span className="text-xs font-black italic">{stat.val}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5 gap-2">
                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setReplayMode(true)}
                      className="text-[8px] font-black uppercase tracking-widest text-axiom-red hover:underline"
                    >
                      Replay
                    </button>
                    <button 
                      onClick={() => handleShare(session.id)}
                      className="flex items-center gap-1 text-[8px] font-black uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                    >
                      <Share2 size={10} />
                      Share
                    </button>
                  </div>
                  {/* PDF Export Disabled for Debugging */}
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
