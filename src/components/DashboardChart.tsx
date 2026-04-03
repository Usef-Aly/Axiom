/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Real-time analytics chart component.
 */
import React, { useMemo } from 'react';
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { motion } from 'motion/react';
import { useShallow } from 'zustand/react/shallow';

const CustomTooltip = React.memo(({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const metric = payload[0].payload.metric;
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
      <div className="bg-oled-black/95 border border-white/10 p-3 rounded-lg backdrop-blur-md shadow-2xl">
        <p className="text-[10px] text-white/40 uppercase tracking-widest mb-1">{payload[0].payload.time}</p>
        <p className="text-lg font-bold text-axiom-red">
          {payload[0].value.toFixed(2)} {getUnit(metric)}
        </p>
        {payload[1] && (
          <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mt-1">
            Trend: {payload[1].value.toFixed(2)} {getUnit(metric)}
          </p>
        )}
      </div>
    );
  }
  return null;
});

export const DashboardChart = React.memo(() => {
  const activeMetric = useDashboardStore((state) => state.activeMetric);
  const data = useDashboardStore((state) => state.data[activeMetric] || []);
  const chartType = useDashboardStore((state) => state.chartType);
  const { warningThreshold, criticalThreshold } = useDashboardStore(useShallow((state) => state.preferences));
  
  // Use useShallow to prevent re-renders if the filtered alerts haven't changed
  const alerts = useDashboardStore(useShallow((state) => 
    state.alerts.filter(a => a.metric === activeMetric)
  ));

  const chartData = useMemo(() => {
    return data.map((d, i) => {
      const window = data.slice(Math.max(0, i - 9), i + 1);
      const avg = window.reduce((a, b) => a + b.value, 0) / window.length;
      
      // Simple linear forecast for next point
      let forecast = avg;
      if (window.length > 2) {
        const last = window[window.length - 1].value;
        const prev = window[window.length - 2].value;
        forecast = last + (last - prev) * 0.5;
      }

      const hasAnomaly = alerts.some(a => a.timestamp === d.timestamp);

      return { ...d, rollingAvg: avg, forecast, hasAnomaly };
    });
  }, [data, alerts]);

  const peak = useMemo(() => {
    if (data.length === 0) return null;
    return data.reduce((prev, curr) => (prev.value > curr.value ? prev : curr));
  }, [data]);

  const renderChart = () => {
    const commonProps = {
      data: chartData,
      margin: { top: 10, right: 10, left: -20, bottom: 0 },
    };

    const components = (
      <>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
        <XAxis
          dataKey="time"
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }}
          minTickGap={40}
        />
        <YAxis
          domain={
            activeMetric === 'FPS' ? [0, 120] : 
            activeMetric === 'Memory' ? [0, 16384] :
            activeMetric === 'Network' ? [0, 100000] :
            [0, 1000]
          }
          axisLine={false}
          tickLine={false}
          tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9 }}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
        
        <ReferenceLine 
          y={
            activeMetric === 'FPS' ? 35 : 
            activeMetric === 'Memory' ? (warningThreshold / 100) * 16384 :
            activeMetric === 'Network' ? (warningThreshold / 100) * 100000 :
            (warningThreshold / 100) * 1000
          } 
          stroke="#fbbf24" 
          strokeDasharray="3 3" 
          opacity={0.3} 
        />
        <ReferenceLine 
          y={
            activeMetric === 'FPS' ? 31 : 
            activeMetric === 'Memory' ? (criticalThreshold / 100) * 16384 :
            activeMetric === 'Network' ? (criticalThreshold / 100) * 100000 :
            (criticalThreshold / 100) * 1000
          } 
          stroke="#bd071c" 
          strokeDasharray="3 3" 
          opacity={0.5} 
        />
        
        {alerts.map((alert, idx) => (
          <ReferenceLine
            key={alert.id}
            x={alert.time}
            stroke={alert.level === 'critical' ? '#bd071c' : '#fbbf24'}
            strokeWidth={1}
            opacity={0.3}
            label={{ position: 'top', value: '!', fill: alert.level === 'critical' ? '#bd071c' : '#fbbf24', fontSize: 12, fontWeight: 'black' }}
          />
        ))}

        {peak && (
          <ReferenceLine
            x={peak.time}
            stroke="transparent"
            label={{ position: 'top', value: 'MAX', fill: '#bd071c', fontSize: 9, fontWeight: 'bold' }}
          />
        )}
      </>
    );

    if (chartType === 'bar') {
      return (
        <BarChart {...commonProps}>
          {components}
          <Bar dataKey="value" fill="#bd071c" radius={[4, 4, 0, 0]} isAnimationActive={true} animationDuration={400} />
        </BarChart>
      );
    }

    if (chartType === 'line') {
      return (
        <LineChart {...commonProps}>
          {components}
          <Line type="monotone" dataKey="value" stroke="#bd071c" strokeWidth={2} dot={false} isAnimationActive={true} animationDuration={400} />
          <Line type="monotone" dataKey="rollingAvg" stroke="rgba(255,255,255,0.2)" strokeWidth={1} dot={false} strokeDasharray="5 5" isAnimationActive={true} animationDuration={400} />
        </LineChart>
      );
    }

    return (
      <AreaChart {...commonProps}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#bd071c" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#bd071c" stopOpacity={0} />
          </linearGradient>
        </defs>
        {components}
        <Area
          type="monotone"
          dataKey="value"
          stroke="#bd071c"
          strokeWidth={3}
          fillOpacity={1}
          fill="url(#colorValue)"
          isAnimationActive={true}
          animationDuration={400}
        />
        <Area
          type="monotone"
          dataKey="rollingAvg"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={1}
          fill="transparent"
          strokeDasharray="5 5"
          isAnimationActive={true}
          animationDuration={400}
        />
      </AreaChart>
    );
  };

  return (
    <motion.div 
      layout
      className="w-full h-[450px] min-h-[450px] p-6 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-xl flex flex-col gap-4 overflow-hidden"
    >
      <div className="flex items-center justify-between shrink-0">
        <div className="flex flex-col gap-0.5">
          <h3 className="text-[10px] font-bold uppercase tracking-widest text-white/40">Real-time Analytics</h3>
          <p className="text-lg font-black tracking-tighter uppercase italic">{activeMetric} <span className="text-axiom-red">Stream</span></p>
        </div>
        <div className="flex gap-3">
          {['area', 'line', 'bar'].map((type) => (
            <button
              key={type}
              onClick={() => useDashboardStore.getState().setChartType(type as any)}
              className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded border transition-all ${
                chartType === type ? 'bg-axiom-red border-axiom-red text-white' : 'border-white/10 text-white/30 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%" minHeight={300}>
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
});
