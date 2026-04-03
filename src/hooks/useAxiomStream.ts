/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Real-time data simulation hook for Axiom.
 */
import { useEffect, useRef, useCallback } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { MetricType, DataPoint } from '../types';

export function useAxiomStream() {
  const addData = useDashboardStore((state) => state.addData);
  const setSimulationPhase = useDashboardStore((state) => state.setSimulationPhase);
  const isPaused = useDashboardStore((state) => state.isPaused);
  const replayMode = useDashboardStore((state) => state.replayMode);
  const speed = useDashboardStore((state) => state.speed);
  const refreshRate = useDashboardStore((state) => state.preferences.refreshRate);
  const activeMetrics = useDashboardStore((state) => state.preferences.activeMetrics);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const phaseTimerRef = useRef(0);
  const currentPhaseRef = useRef<'stable' | 'spike' | 'degradation' | 'recovery'>('stable');
  const baselineRef = useRef<Record<MetricType, number>>({
    FPS: 60,
    Memory: 2048, // MB
    Network: 5000, // kb/s
    Latency: 25 // ms
  });

  const getSimulatedValue = useCallback((metric: MetricType): number => {
    const phase = currentPhaseRef.current;
    const baseline = baselineRef.current[metric];
    const noise = (Math.random() - 0.5) * 2; // -1 to 1
    const trend = Math.sin(Date.now() / 10000) * 5; // Slow oscillation trend

    let value = baseline;

    switch (phase) {
      case 'stable': {
        if (metric === 'FPS') value = 60 + noise * 1.5 + (trend * 0.2);
        else if (metric === 'Memory') value = baseline + noise * 50 + (trend * 20);
        else if (metric === 'Network') value = baseline + noise * 200 + (trend * 100);
        else if (metric === 'Latency') value = baseline + noise * 3 + (trend * 0.5);
        break;
      }
      case 'spike': {
        const spikeIntensity = Math.random() * 0.5 + 0.5;
        if (metric === 'FPS') value = 35 + noise * 5;
        else if (metric === 'Memory') value = baseline + 4000 * spikeIntensity + noise * 500;
        else if (metric === 'Network') value = baseline - 3000 * spikeIntensity + noise * 500;
        else if (metric === 'Latency') value = baseline + 400 * spikeIntensity + noise * 60;
        break;
      }
      case 'degradation': {
        const progress = Math.min(1, phaseTimerRef.current / 25); 
        if (metric === 'FPS') value = 60 - progress * 25 + noise * 4;
        else if (metric === 'Memory') value = baseline + progress * 8000 + noise * 500;
        else if (metric === 'Network') value = baseline - progress * 4000 + noise * 400;
        else if (metric === 'Latency') value = baseline + progress * 700 + noise * 80;
        break;
      }
      case 'recovery': {
        const progress = Math.min(1, phaseTimerRef.current / 20);
        if (metric === 'FPS') value = 35 + progress * 25 + noise * 2;
        else if (metric === 'Memory') value = (baseline + 8000) - progress * 8000 + noise * 200;
        else if (metric === 'Network') value = 1000 + progress * 4000 + noise * 300;
        else if (metric === 'Latency') value = 700 - progress * 675 + noise * 15;
        break;
      }
    }

    // Fallback Handling & Minimum Thresholds
    if (metric === 'FPS') return Math.max(30, value);
    if (metric === 'Memory') return Math.max(100, value);
    if (metric === 'Network') return Math.max(50, value);
    if (metric === 'Latency') return Math.max(5, value);
    
    return Math.max(1, value);
  }, []);

  const generatePoint = useCallback((metric: MetricType): DataPoint => {
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const timestamp = now.getTime();
    const value = getSimulatedValue(metric);
    
    return { time, timestamp, value, metric };
  }, [getSimulatedValue]);

  useEffect(() => {
    if (isPaused || replayMode) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const tick = () => {
      // Phase Management
      phaseTimerRef.current++;
      
      const phaseDuration = currentPhaseRef.current === 'stable' ? 40 : 15;
      
      if (phaseTimerRef.current >= phaseDuration) {
        phaseTimerRef.current = 0;
        const phases: ('stable' | 'spike' | 'degradation' | 'recovery')[] = ['stable', 'spike', 'degradation', 'recovery'];
        
        // Narrative flow: stable -> spike -> recovery -> stable -> degradation -> recovery -> stable
        if (currentPhaseRef.current === 'stable') {
          const next = Math.random() > 0.5 ? 'spike' : 'degradation';
          currentPhaseRef.current = next;
        } else if (currentPhaseRef.current === 'spike' || currentPhaseRef.current === 'degradation') {
          currentPhaseRef.current = 'recovery';
        } else {
          currentPhaseRef.current = 'stable';
        }

        const messages = {
          stable: 'System operating within normal parameters.',
          spike: 'Sudden resource contention detected. Performance impacted.',
          degradation: 'Gradual system degradation observed. Investigating root cause.',
          recovery: 'System state normalizing. Recovery procedures active.'
        };

        setSimulationPhase(currentPhaseRef.current, messages[currentPhaseRef.current]);
      }

      activeMetrics.forEach((metric) => {
        const point = generatePoint(metric);
        addData(point);
      });
    };

    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(tick, refreshRate / speed);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [addData, isPaused, replayMode, speed, refreshRate, activeMetrics, generatePoint, setSimulationPhase]);
}
