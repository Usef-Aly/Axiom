import { useDashboardStore } from '../store/useDashboardStore';
import { AlertTriangle, Bell, Settings2, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { toast, Toaster } from 'sonner';
import { useEffect, useRef } from 'react';
import { useShallow } from 'zustand/react/shallow';

export function AlertSystem() {
  const preferences = useDashboardStore(useShallow((state) => state.preferences));
  const alerts = useDashboardStore((state) => state.alerts);
  const clearAlerts = useDashboardStore((state) => state.clearAlerts);
  const updatePreferences = useDashboardStore((state) => state.updatePreferences);
  const lastAlertId = useRef<string | null>(null);

  useEffect(() => {
    const latest = alerts[0];
    if (latest && latest.id !== lastAlertId.current) {
      lastAlertId.current = latest.id;
      if (latest.level === 'critical') {
        toast.error(latest.message, {
          description: `Value: ${latest.value.toFixed(1)}% | Time: ${latest.time}`,
          duration: 5000,
        });
      } else {
        toast.warning(latest.message, {
          duration: 3000,
        });
      }
    }
  }, [alerts]);

  return (
    <div className="flex flex-col gap-4 w-full">
      <Toaster theme="dark" position="top-right" expand={false} richColors />
      
      <div className="flex flex-col gap-4 p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert size={16} className="text-axiom-red" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/80">Alert Configuration</h3>
          </div>
          <button
            onClick={clearAlerts}
            className="text-[9px] uppercase tracking-widest text-white/20 hover:text-axiom-red font-bold transition-colors"
          >
            Clear Log
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Warning</span>
              <span className="text-xs font-black text-yellow-500 italic">{preferences.warningThreshold}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.warningThreshold}
              onChange={(e) => updatePreferences({ warningThreshold: Number(e.target.value) })}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-yellow-500"
            />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">Critical</span>
              <span className="text-xs font-black text-axiom-red italic">{preferences.criticalThreshold}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.criticalThreshold}
              onChange={(e) => updatePreferences({ criticalThreshold: Number(e.target.value) })}
              className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-axiom-red"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
        <AnimatePresence initial={false}>
          {alerts.length === 0 ? (
            <div className="p-8 border border-dashed border-white/5 rounded-2xl flex flex-col items-center gap-2 opacity-20">
              <Bell size={24} />
              <span className="text-[10px] uppercase tracking-widest font-bold">No active alerts</span>
            </div>
          ) : (
            alerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`flex items-center gap-4 p-4 border rounded-2xl backdrop-blur-md relative overflow-hidden ${
                  alert.level === 'critical' 
                    ? 'bg-axiom-red/10 border-axiom-red/30' 
                    : 'bg-yellow-500/10 border-yellow-500/30'
                }`}
              >
                <div className={`p-2 rounded-lg ${alert.level === 'critical' ? 'bg-axiom-red/20' : 'bg-yellow-500/20'}`}>
                  <AlertTriangle className={alert.level === 'critical' ? 'text-axiom-red' : 'text-yellow-500'} size={16} />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[10px] font-black text-white/90 uppercase italic tracking-tight">
                    {alert.message}
                  </span>
                  <span className="text-[9px] text-white/30 uppercase tracking-widest font-bold">
                    {alert.time} • Threshold: {alert.threshold}%
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
