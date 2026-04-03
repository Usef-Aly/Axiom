/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Metric summary cards component.
 */
import { useMemo } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { motion } from 'motion/react';
import { MetricType } from '../types';

interface MetricCardProps {
  metric: MetricType;
  idx: number;
  isActive: boolean;
  onClick: () => void;
  key?: any;
}

function MetricCard({ metric, idx, isActive, onClick }: MetricCardProps) {
  const data = useDashboardStore((state) => state.data[metric] || []);
  const lastValue = data[data.length - 1]?.value || 0;

  const getUnit = (m: MetricType) => {
    switch (m) {
      case 'FPS': return 'FPS';
      case 'Memory': return 'MB';
      case 'Network': return 'kb/s';
      case 'Latency': return 'ms';
      default: return '%';
    }
  };

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: idx * 0.05 }}
      onClick={onClick}
      className={`p-5 border rounded-2xl transition-all flex flex-col gap-2 text-left relative overflow-hidden group ${
        isActive 
          ? 'bg-axiom-red/10 border-axiom-red shadow-[0_0_20px_rgba(189,7,28,0.1)]' 
          : 'bg-white/5 border-white/10 hover:bg-white/10'
      }`}
    >
      {isActive && (
        <motion.div 
          layoutId="active-glow"
          className="absolute inset-0 bg-gradient-to-br from-axiom-red/20 to-transparent pointer-events-none"
        />
      )}
      <span className={`text-[10px] uppercase tracking-widest font-bold ${isActive ? 'text-axiom-red' : 'text-white/40'}`}>
        {metric}
      </span>
      <div className="flex items-baseline gap-1">
        <span className="text-3xl font-black tracking-tighter italic">
          {lastValue.toFixed(metric === 'FPS' ? 0 : 1)}
        </span>
        <span className="text-[10px] text-white/20 font-bold uppercase tracking-widest">{getUnit(metric)}</span>
      </div>
      <div className="mt-2 h-1 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          animate={{ width: `${Math.min(100, metric === 'FPS' ? (lastValue / 60) * 100 : metric === 'Memory' ? (lastValue / 16384) * 100 : metric === 'Network' ? (lastValue / 100000) * 100 : lastValue)}%` }}
          className={`h-full ${isActive ? 'bg-axiom-red' : 'bg-white/20'}`}
        />
      </div>
    </motion.button>
  );
}

export function StatsCards() {
  const activeMetric = useDashboardStore((state) => state.activeMetric);
  const setActiveMetric = useDashboardStore((state) => state.setActiveMetric);
  const metrics: MetricType[] = ['FPS', 'Memory', 'Network', 'Latency'];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {metrics.map((metric, idx) => (
        <MetricCard
          key={metric}
          metric={metric}
          idx={idx}
          isActive={activeMetric === metric}
          onClick={() => setActiveMetric(metric)}
        />
      ))}
    </div>
  );
}
