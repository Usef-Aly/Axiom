import { useMemo } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { Download, Table, RotateCcw } from 'lucide-react';
import { useShallow } from 'zustand/react/shallow';

export function HistoricalAnalysis() {
  const history = useDashboardStore(useShallow((state) => state.history));
  const activeMetric = useDashboardStore((state) => state.activeMetric);
  const resetSession = useDashboardStore((state) => state.resetSession);
  const activeHistory = history[activeMetric] || [];

  const stats = useMemo(() => {
    if (activeHistory.length === 0) return { min: 0, max: 0, avg: 0 };
    const values = activeHistory.map((h) => h.value);
    return {
      min: Math.min(...values),
      max: Math.max(...values),
      avg: values.reduce((a, b) => a + b, 0) / values.length,
    };
  }, [activeHistory]);

  const exportData = (format: 'csv' | 'json') => {
    let content = '';
    let mimeType = '';
    let fileName = `axiom_${activeMetric.toLowerCase()}_data_${new Date().getTime()}`;

    if (format === 'csv') {
      content = 'Time,Value,Metric\n' + activeHistory.map((h) => `${h.time},${h.value},${h.metric}`).join('\n');
      mimeType = 'text/csv';
      fileName += '.csv';
    } else {
      content = JSON.stringify(activeHistory, null, 2);
      mimeType = 'application/json';
      fileName += '.json';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
  };

  const getUnit = (m: string) => {
    switch (m) {
      case 'FPS': return 'FPS';
      case 'Memory': return 'MB';
      case 'Network': return 'kb/s';
      case 'Latency': return 'ms';
      default: return '%';
    }
  };

  return (
    <div className="w-full p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Table size={18} className="text-white/40" />
          <h3 className="text-sm font-bold uppercase tracking-widest text-white/80">Historical Analysis</h3>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetSession}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-axiom-red/20 border border-white/10 transition-all text-[10px] font-bold uppercase tracking-widest text-white/40 hover:text-axiom-red"
          >
            <RotateCcw size={12} /> Reset
          </button>
          <button
            onClick={() => exportData('csv')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-[10px] font-bold uppercase tracking-widest"
          >
            <Download size={12} /> CSV
          </button>
          <button
            onClick={() => exportData('json')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 transition-all text-[10px] font-bold uppercase tracking-widest"
          >
            <Download size={12} /> JSON
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Session Min', value: stats.min.toFixed(2) },
          { label: 'Session Max', value: stats.max.toFixed(2) },
          { label: 'Session Avg', value: stats.avg.toFixed(2) },
        ].map((s) => (
          <div key={s.label} className="flex flex-col gap-1">
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold">{s.label}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold tracking-tighter">{s.value}</span>
              <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{getUnit(activeMetric)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-[10px] text-white/20 uppercase tracking-widest font-bold text-center">
        Tracking {activeHistory.length} {activeMetric} data points in current session
      </div>
    </div>
  );
}
