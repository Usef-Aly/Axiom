/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Global state management for the Axiom dashboard.
 */
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { DashboardState, DataPoint, Alert, MetricType, UserPreferences, AnalysisSession, BenchmarkResult, Project } from '../types';

const DEFAULT_PREFERENCES: UserPreferences = {
  theme: 'oled',
  refreshRate: 1000,
  warningThreshold: 70,
  criticalThreshold: 90,
  activeMetrics: ['FPS', 'Memory', 'Network', 'Latency'],
};

const generateInitialData = (metric: MetricType, count: number = 60) => {
  const data: DataPoint[] = [];
  const now = Date.now();
  for (let i = count; i >= 0; i--) {
    const timestamp = now - i * 1000;
    const date = new Date(timestamp);
    const time = date.toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    let value = 0;
    if (metric === 'FPS') value = 58 + Math.random() * 4;
    if (metric === 'Memory') value = 2048 + Math.random() * 150;
    if (metric === 'Network') value = 4800 + Math.random() * 400;
    if (metric === 'Latency') value = 22 + Math.random() * 8;
    
    data.push({ time, timestamp, value, metric });
  }
  return data;
};

const MOCK_SESSIONS: AnalysisSession[] = [
  {
    id: 'ax-882',
    startTime: Date.now() - 3600000,
    endTime: Date.now() - 3540000,
    data: { FPS: [], Memory: [], Network: [], Latency: [] },
    summary: { avgFps: 59.2, avgMemory: 2105, avgLatency: 24.1, score: 96, anomalies: 0 }
  },
  {
    id: 'ax-741',
    startTime: Date.now() - 7200000,
    endTime: Date.now() - 7140000,
    data: { FPS: [], Memory: [], Network: [], Latency: [] },
    summary: { avgFps: 42.5, avgMemory: 8500, avgLatency: 120.5, score: 68, anomalies: 12 }
  },
  {
    id: 'ax-901',
    startTime: Date.now() - 10800000,
    endTime: Date.now() - 10740000,
    data: { FPS: [], Memory: [], Network: [], Latency: [] },
    summary: { avgFps: 59.8, avgMemory: 1980, avgLatency: 18.5, score: 98, anomalies: 0 }
  }
];

export const useDashboardStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // SaaS State
      activeProject: null,
      projects: [],
      errorLogs: [],
      webVitals: [
        { id: 'v1', projectId: 'demo', name: 'LCP', value: 1200, rating: 'good', timestamp: Date.now(), url: '/local/lcp' },
        { id: 'v2', projectId: 'demo', name: 'FCP', value: 800, rating: 'good', timestamp: Date.now(), url: '/local/fcp' },
        { id: 'v3', projectId: 'demo', name: 'TTFB', value: 150, rating: 'good', timestamp: Date.now(), url: '/local/ttfb' },
      ],
      usage: {
        projectId: 'demo',
        month: new Date().toISOString().slice(0, 7),
        requestCount: 1250,
        errorCount: 12,
        lastUpdated: Date.now()
      },
      subscription: {
        id: 'sub_123',
        projectId: 'demo',
        plan: 'pro',
        status: 'active',
        currentPeriodEnd: Date.now() + 30 * 24 * 60 * 60 * 1000
      },
      
      setProjects: (projects) => set({ projects }),
      setActiveProject: (project) => set({ activeProject: project }),
      setErrorLogs: (logs) => set({ errorLogs: logs }),
      setWebVitals: (vitals) => set({ webVitals: vitals }),
      setUsage: (usage) => set({ usage }),
      setSubscription: (subscription) => set({ subscription }),
      
      createProject: async (name) => {
        const projectId = Math.random().toString(36).substring(2, 11);
        const apiKey = `ax_${Math.random().toString(36).substring(2, 15)}`;
        
        const project: Project = {
          id: projectId,
          name,
          apiKey,
          ownerId: 'local-user',
          teamMembers: ['local-user'],
          createdAt: Date.now(),
        };
        
        set((state) => ({ projects: [...state.projects, project], activeProject: project }));
      },

      data: {
        FPS: generateInitialData('FPS'),
        Memory: generateInitialData('Memory'),
        Network: generateInitialData('Network'),
        Latency: generateInitialData('Latency'),
      },
      history: {
        FPS: generateInitialData('FPS', 100),
        Memory: generateInitialData('Memory', 100),
        Network: generateInitialData('Network', 100),
        Latency: generateInitialData('Latency', 100),
      },
      activeMetric: 'FPS',
      isPaused: false,
      speed: 1,
      chartType: 'area',
      
      // Analysis
      isAnalyzing: false,
      analysisStartTime: null,
      sessions: MOCK_SESSIONS,
      
      // Benchmark
      benchmarkMode: false,
      benchmarkProgress: 0,
      lastBenchmark: null,
      
      // Replay
      replayMode: false,
      replayIndex: 0,
      
      isComparing: false,
      compareSessionIds: null,
      sharedSessionId: null,
      
      // Score
      performanceScore: 100,
      simulationPhase: 'stable',
      simulationMessage: 'System operating within normal parameters.',

      alerts: [],
      preferences: DEFAULT_PREFERENCES,
      hasHydrated: false,

      setHasHydrated: (val) => set({ hasHydrated: val }),
      setSimulationPhase: (phase, message) => set({ simulationPhase: phase, simulationMessage: message }),

      addData: (point: DataPoint) =>
        set((state) => {
          if (state.replayMode) return state;

          const metric = point.metric;
          const currentData = state.data || { FPS: [], Memory: [], Network: [], Latency: [] };
          const currentHistory = state.history || { FPS: [], Memory: [], Network: [], Latency: [] };
          
          const metricData = [...(currentData[metric] || []), point].slice(-100);
          const metricHistory = [...(currentHistory[metric] || []), point].slice(-2000);

          // Calculate Performance Score
          let newScore = state.performanceScore;
          if (metric === 'FPS' || metric === 'Memory' || metric === 'Latency') {
            const lastFps = metric === 'FPS' ? point.value : (currentData.FPS[currentData.FPS.length - 1]?.value || 60);
            const lastMem = metric === 'Memory' ? point.value : (currentData.Memory[currentData.Memory.length - 1]?.value || 2048);
            const lastLat = metric === 'Latency' ? point.value : (currentData.Latency[currentData.Latency.length - 1]?.value || 25);
            
            const fpsS = Math.min(100, (lastFps / 60) * 100);
            const memS = Math.max(0, 100 - (lastMem / 16384) * 100);
            const latS = Math.max(0, 100 - (lastLat / 1000) * 100);
            newScore = Math.round((fpsS * 0.5) + (memS * 0.25) + (latS * 0.25));
          }

          const { warningThreshold, criticalThreshold } = state.preferences;
          let newAlerts = [...state.alerts];

          // Normalize value for alert comparison if needed
          let normalizedValue = point.value;
          if (metric === 'Memory') normalizedValue = (point.value / 16384) * 100;
          else if (metric === 'Network') normalizedValue = (point.value / 100000) * 100;
          else if (metric === 'Latency') normalizedValue = (point.value / 1000) * 100;

          const isAlert = metric === 'FPS' 
            ? point.value < 35 
            : normalizedValue >= warningThreshold;

          if (isAlert) {
            const level = (metric === 'FPS' ? point.value < 31 : normalizedValue >= criticalThreshold) ? 'critical' : 'warning';
            const alert: Alert = {
              id: Math.random().toString(36).substring(2, 11),
              time: point.time,
              timestamp: point.timestamp,
              value: point.value,
              threshold: level === 'critical' ? criticalThreshold : warningThreshold,
              level,
              metric,
              message: `${metric} reached ${level} level: ${point.value.toFixed(1)}`,
            };
            newAlerts = [alert, ...newAlerts].slice(0, 50);
          }

          return {
            data: { ...state.data, [metric]: metricData },
            history: { ...state.history, [metric]: metricHistory },
            alerts: newAlerts,
            performanceScore: newScore,
            benchmarkProgress: state.benchmarkMode ? Math.min(100, state.benchmarkProgress + 1) : 0
          };
        }),

      setActiveMetric: (activeMetric) => set({ activeMetric }),
      setPaused: (isPaused) => set({ isPaused }),
      setSpeed: (speed) => set({ speed }),
      setChartType: (chartType) => set({ chartType }),
      updatePreferences: (newPrefs) =>
        set((state) => ({
          preferences: { ...state.preferences, ...newPrefs },
        })),
      clearAlerts: () => set({ alerts: [] }),
      resetSession: () =>
        set({
          data: { FPS: [], Memory: [], Network: [], Latency: [] },
          history: { FPS: [], Memory: [], Network: [], Latency: [] },
          alerts: [],
          performanceScore: 100,
        }),

      // New Actions
      startAnalysis: () => set({ 
        isAnalyzing: true, 
        analysisStartTime: Date.now(),
        data: { FPS: [], Memory: [], Network: [], Latency: [] },
        alerts: []
      }),
      
      stopAnalysis: () => set((state) => {
        const data = state.data;
        const avgFps = data.FPS.reduce((a, b) => a + b.value, 0) / (data.FPS.length || 1);
        const avgMem = data.Memory.reduce((a, b) => a + b.value, 0) / (data.Memory.length || 1);
        const avgLat = data.Latency.reduce((a, b) => a + b.value, 0) / (data.Latency.length || 1);
        
        const fpsS = Math.min(100, (avgFps / 60) * 100);
        const memS = Math.max(0, 100 - (avgMem / 16384) * 100);
        const latS = Math.max(0, 100 - (avgLat / 1000) * 100);
        const finalScore = Math.round((fpsS * 0.5) + (memS * 0.25) + (latS * 0.25));

        const session: AnalysisSession = {
          id: Math.random().toString(36).substring(2, 11),
          startTime: state.analysisStartTime || Date.now(),
          endTime: Date.now(),
          data: { ...state.data },
          summary: {
            avgFps,
            avgMemory: avgMem,
            avgLatency: avgLat,
            score: finalScore,
            anomalies: state.alerts.length
          }
        };

        return {
          isAnalyzing: false,
          analysisStartTime: null,
          sessions: [session, ...state.sessions].slice(0, 10)
        };
      }),

      startBenchmark: () => {
        set({ benchmarkMode: true, benchmarkProgress: 0 });
        setTimeout(() => {
          set((state) => {
            const fps = state.data.FPS[state.data.FPS.length - 1]?.value || 60;
            const mem = state.data.Memory[state.data.Memory.length - 1]?.value || 2048;
            const lat = state.data.Latency[state.data.Latency.length - 1]?.value || 25;
            
            const score = state.performanceScore;
            let tier: any = 'F';
            if (score > 90) tier = 'S';
            else if (score > 80) tier = 'A';
            else if (score > 70) tier = 'B';
            else if (score > 50) tier = 'C';

            return {
              benchmarkMode: false,
              benchmarkProgress: 100,
              lastBenchmark: {
                timestamp: Date.now(),
                tier,
                score,
                fps,
                memory: mem,
                latency: lat
              }
            };
          });
        }, 10000);
      },

      setReplayMode: (replayMode) => set((state) => {
        if (!replayMode) {
          return { replayMode, replayIndex: 0 };
        }
        return { replayMode, replayIndex: 0 };
      }),
      setReplayIndex: (replayIndex) => set((state) => {
        const session = state.sessions[0]; // Replaying latest for now
        if (!session) return { replayIndex };

        // Update the 'data' state to show the state at this index
        const newData = { ...state.data };
        (Object.keys(session.data) as MetricType[]).forEach(metric => {
          newData[metric] = session.data[metric].slice(0, replayIndex + 1).slice(-60);
        });

        return { replayIndex, data: newData };
      }),
      deleteSession: (id) => set((state) => ({
        sessions: state.sessions.filter(s => s.id !== id)
      })),

      setComparing: (isComparing) => set({ isComparing }),
      setCompareSessions: (compareSessionIds) => set({ compareSessionIds }),
      
      shareSession: async (id) => {
        const session = get().sessions.find(s => s.id === id);
        if (!session) throw new Error('Session not found');
        
        set({ sharedSessionId: session.id });
        return session.id;
      },
      
      loadSharedSession: async (id) => {
        const session = get().sessions.find(s => s.id === id);
        if (session) {
          set((state) => {
            const newData = { ...state.data };
            (Object.keys(session.data) as MetricType[]).forEach(metric => {
              if (session.data[metric] && session.data[metric].length > 0) {
                newData[metric] = session.data[metric].slice(0, 1);
              }
            });

            return {
              replayMode: true,
              replayIndex: 0,
              data: newData
            };
          });
        }
      },
    }),
    {
      name: 'axiom-dashboard-v3-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
      partialize: (state) => ({
        preferences: state.preferences,
        chartType: state.chartType,
        sessions: state.sessions,
        lastBenchmark: state.lastBenchmark,
        activeProject: state.activeProject,
        projects: state.projects,
      }),
    }
  )
);
