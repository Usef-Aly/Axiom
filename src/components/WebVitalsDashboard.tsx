import React, { useMemo } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  ReferenceLine
} from 'recharts';
import { motion } from 'motion/react';
import { Zap, Clock, Activity, AlertCircle } from 'lucide-react';

export const WebVitalsDashboard = () => {
  const { webVitals } = useDashboardStore();

  const chartsData = useMemo(() => {
    const lcp = webVitals.filter(v => v.name === 'LCP').slice(-20);
    const fcp = webVitals.filter(v => v.name === 'FCP').slice(-20);
    const ttfb = webVitals.filter(v => v.name === 'TTFB').slice(-20);

    return { lcp, fcp, ttfb };
  }, [webVitals]);

  const renderChart = (title: string, data: any[], color: string, threshold: number, unit: string = 'ms') => (
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center`} style={{ backgroundColor: `${color}20` }}>
            <Activity className="w-5 h-5" style={{ color }} />
          </div>
          <div>
            <h3 className="text-lg font-black tracking-tight uppercase italic">{title}</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Real-time Core Web Vital</p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-2xl font-black tabular-nums" style={{ color }}>
            {data[data.length - 1]?.value.toFixed(0) || 0}
            <span className="text-xs ml-1 opacity-40">{unit}</span>
          </span>
        </div>
      </div>

      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`gradient-${title}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis 
              dataKey="timestamp" 
              hide 
            />
            <YAxis 
              stroke="rgba(255,255,255,0.2)" 
              fontSize={10} 
              tickFormatter={(v) => `${v}${unit}`}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
              itemStyle={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}
              labelStyle={{ display: 'none' }}
            />
            <ReferenceLine y={threshold} stroke="#bd071c" strokeDasharray="3 3" label={{ position: 'right', value: 'Limit', fill: '#bd071c', fontSize: 10 }} />
            <Area
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={3}
              fillOpacity={1}
              fill={`url(#gradient-${title})`}
              animationDuration={1000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#bd071c]/10 border border-[#bd071c]/20 rounded-3xl p-6 flex items-center gap-4">
          <Zap className="w-8 h-8 text-[#bd071c]" />
          <div>
            <p className="text-[10px] font-bold text-[#bd071c] uppercase tracking-[0.2em]">System Health</p>
            <h4 className="text-xl font-black uppercase italic">Optimal</h4>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center gap-4">
          <Clock className="w-8 h-8 text-white/40" />
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Avg Load Time</p>
            <h4 className="text-xl font-black uppercase italic">1.2s</h4>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center gap-4">
          <AlertCircle className="w-8 h-8 text-white/40" />
          <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">Total Events</p>
            <h4 className="text-xl font-black uppercase italic">{webVitals.length}</h4>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {renderChart('Largest Contentful Paint', chartsData.lcp, '#bd071c', 2500)}
        {renderChart('First Contentful Paint', chartsData.fcp, '#ffffff', 1800)}
        {renderChart('Time to First Byte', chartsData.ttfb, '#bd071c', 600)}
        
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group">
          <div className="absolute top-4 right-4">
            <span className="px-2 py-0.5 bg-[#bd071c]/10 border border-[#bd071c]/20 rounded text-[8px] font-black uppercase tracking-widest text-[#bd071c]">Pro</span>
          </div>
          <div className="w-16 h-16 bg-[#bd071c]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
            <Activity className="w-8 h-8 text-[#bd071c]" />
          </div>
          <h3 className="text-2xl font-black mb-2 uppercase italic">AI Performance Insights</h3>
          <p className="text-white/40 text-sm max-w-xs mb-8 font-medium leading-relaxed">
            Upgrade to Axiom Pro to unlock our neural engine. Automatically identify the exact line of code causing performance bottlenecks.
          </p>
          <button className="px-8 py-3 bg-[#bd071c] hover:bg-[#bd071c]/80 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(189,7,28,0.2)]">
            Start Pro Trial
          </button>
        </div>
      </div>
    </div>
  );
};
