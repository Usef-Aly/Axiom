export type MetricType = 'FPS' | 'Memory' | 'Network' | 'Latency';
export type AlertLevel = 'warning' | 'critical';
export type ChartType = 'area' | 'line' | 'bar';
export type BenchmarkTier = 'S' | 'A' | 'B' | 'C' | 'F';

export interface DataPoint {
  time: string;
  timestamp: number;
  value: number;
  metric: MetricType;
}

export interface Alert {
  id: string;
  time: string;
  timestamp: number;
  value: number;
  threshold: number;
  level: AlertLevel;
  metric: MetricType;
  message: string;
}

export interface AnalysisSession {
  id: string;
  startTime: number;
  endTime: number;
  data: Record<MetricType, DataPoint[]>;
  summary: {
    avgFps: number;
    avgMemory: number;
    avgLatency: number;
    score: number;
    anomalies: number;
  };
}

export interface BenchmarkResult {
  timestamp: number;
  tier: BenchmarkTier;
  score: number;
  fps: number;
  memory: number;
  latency: number;
}

export interface UserPreferences {
  theme: 'dark' | 'light' | 'oled';
  refreshRate: number;
  warningThreshold: number;
  criticalThreshold: number;
  activeMetrics: MetricType[];
}

export interface Project {
  id: string;
  name: string;
  apiKey: string;
  ownerId: string;
  teamMembers: string[]; // UIDs
  createdAt: number;
}

export interface ErrorLog {
  id: string;
  projectId: string;
  message: string;
  stack?: string;
  url: string;
  timestamp: number;
  browser: string;
  os: string;
}

export interface TeamMember {
  uid: string;
  email: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface WebVital {
  id: string;
  projectId: string;
  name: 'LCP' | 'FCP' | 'TTFB' | 'CLS' | 'FID';
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  timestamp: number;
  url: string;
}

export interface ProjectUsage {
  projectId: string;
  month: string; // YYYY-MM
  requestCount: number;
  errorCount: number;
  lastUpdated: number;
}

export interface Subscription {
  id: string;
  projectId: string;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due';
  currentPeriodEnd: number;
  billingCustomerId?: string;
  billingSubscriptionId?: string;
}

export interface DashboardState {
  // SaaS State
  activeProject: Project | null;
  projects: Project[];
  errorLogs: ErrorLog[];
  webVitals: WebVital[];
  usage: ProjectUsage | null;
  subscription: Subscription | null;
  
  setProjects: (projects: Project[]) => void;
  setActiveProject: (project: Project | null) => void;
  createProject: (name: string) => Promise<void>;
  setErrorLogs: (logs: ErrorLog[]) => void;
  setWebVitals: (vitals: WebVital[]) => void;
  setUsage: (usage: ProjectUsage | null) => void;
  setSubscription: (sub: Subscription | null) => void;

  // Data
  data: Record<MetricType, DataPoint[]>;
  history: Record<MetricType, DataPoint[]>;
  activeMetric: MetricType;
  
  // Controls
  isPaused: boolean;
  speed: number;
  chartType: ChartType;
  
  // Analysis & Session Tracking
  isAnalyzing: boolean;
  analysisStartTime: number | null;
  sessions: AnalysisSession[];
  
  // Benchmark
  benchmarkMode: boolean;
  benchmarkProgress: number;
  lastBenchmark: BenchmarkResult | null;
  
  // Replay
  replayMode: boolean;
  replayIndex: number;
  
  // Sharing & Comparison
  isComparing: boolean;
  compareSessionIds: [string, string] | null;
  sharedSessionId: string | null;
  
  // Performance Score
  performanceScore: number;
  simulationPhase: 'stable' | 'spike' | 'degradation' | 'recovery';
  simulationMessage: string;
  
  // Alerts
  alerts: Alert[];
  
  // Preferences
  preferences: UserPreferences;
  hasHydrated: boolean;
  
  // Actions
  addData: (point: DataPoint) => void;
  setSimulationPhase: (phase: 'stable' | 'spike' | 'degradation' | 'recovery', message: string) => void;
  setActiveMetric: (metric: MetricType) => void;
  setPaused: (paused: boolean) => void;
  setSpeed: (speed: number) => void;
  setChartType: (type: ChartType) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  clearAlerts: () => void;
  resetSession: () => void;
  setHasHydrated: (val: boolean) => void;
  
  // New Actions
  startAnalysis: () => void;
  stopAnalysis: () => void;
  startBenchmark: () => void;
  setReplayMode: (val: boolean) => void;
  setReplayIndex: (idx: number) => void;
  deleteSession: (id: string) => void;
  
  // Sharing & Comparison Actions
  setComparing: (val: boolean) => void;
  setCompareSessions: (ids: [string, string] | null) => void;
  shareSession: (id: string) => Promise<string>;
  loadSharedSession: (id: string) => Promise<void>;
}
