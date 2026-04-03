/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Main application entry point for the Axiom dashboard.
 */
import React, { useEffect, useState, useRef } from 'react';
import { useDashboardStore } from './store/useDashboardStore';
import { useAxiomStream } from './hooks/useAxiomStream';
import { DashboardChart } from './components/DashboardChart';
import { StatsCards } from './components/StatsCards';
import { PerformanceControls } from './components/PerformanceControls';
import { SessionManager } from './components/SessionManager';
import { SessionComparison } from './components/SessionComparison';
import { AIInsights } from './components/AIInsights';
import { ProjectSelector } from './components/ProjectSelector';
import { IntegrationGuide } from './components/IntegrationGuide';
import { ErrorTracking } from './components/ErrorTracking';
import { WebVitalsDashboard } from './components/WebVitalsDashboard';
import { UsageStats } from './components/UsageStats';
import { LandingPage } from './components/LandingPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useAlerting } from './hooks/useAlerting';
import { 
  Zap, 
  Shield, 
  Layout, 
  Code, 
  AlertCircle, 
  Users, 
  Menu,
  X,
  Activity,
  CreditCard,
  LogOut,
  Sparkles,
  Copyright,
  Book
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Toaster, toast } from 'sonner';
import { Docs } from './components/Docs';

type Tab = 'dashboard' | 'webvitals' | 'integration' | 'errors' | 'usage' | 'team' | 'docs';

export default function App() {
  const { 
    hasHydrated, 
    loadSharedSession, 
    isComparing, 
    setProjects,
    setActiveProject,
    activeProject,
    subscription
  } = useDashboardStore();
  
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAppStarted, setIsAppStarted] = useState(false);
  const isLoadedRef = useRef(false);

  useAxiomStream();
  useAlerting();

  useEffect(() => {
    if (hasHydrated && !isLoadedRef.current) {
      const params = new URLSearchParams(window.location.search);
      const sessionId = params.get('session');
      if (sessionId) {
        isLoadedRef.current = true;
        loadSharedSession(sessionId);
      }
    }
  }, [hasHydrated, loadSharedSession]);

  useEffect(() => {
    if (isAppStarted && !activeProject) {
      const defaultProject = {
        id: 'axiom-default',
        name: 'Main Dashboard',
        apiKey: 'ax_live_777888',
        ownerId: 'local-user',
        teamMembers: ['local-user'],
        createdAt: Date.now()
      };
      setProjects([defaultProject]);
      setActiveProject(defaultProject);
    }
  }, [isAppStarted, activeProject, setProjects, setActiveProject]);

  const handleStartApp = () => {
    setIsAppStarted(true);
    toast.success('Welcome to Axiom!', {
      description: 'Your real-time dashboard is ready.'
    });
  };

  if (!hasHydrated) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#bd071c] border-t-transparent rounded-full animate-spin" />
          <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.3em]">Initializing Axiom...</p>
        </div>
      </div>
    );
  }

  if (!isAppStarted) {
    return (
      <>
        <Toaster position="top-right" theme="dark" />
        <LandingPage 
          onStartTrial={handleStartApp} 
          onTryDemo={handleStartApp}
        />
      </>
    );
  }

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Layout },
    { id: 'webvitals', label: 'Web Vitals', icon: Activity },
    { id: 'integration', label: 'Integration', icon: Code },
    { id: 'errors', label: 'Error Tracking', icon: AlertCircle },
    { id: 'usage', label: 'Usage & Billing', icon: CreditCard },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'docs', label: 'Documentation', icon: Book },
  ];

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-[#0a0a0a] text-white flex overflow-hidden font-sans selection:bg-[#bd071c] selection:text-white">
        <Toaster position="top-right" theme="dark" />

        {/* Sidebar */}
        <motion.aside
          initial={false}
          animate={{ width: isSidebarOpen ? 260 : 80 }}
          className="h-screen bg-black border-r border-white/10 flex flex-col z-50"
        >
          <div className={`p-6 flex ${isSidebarOpen ? 'items-center justify-between' : 'flex-col items-center gap-4'}`}>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#bd071c] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(189,7,28,0.4)] shrink-0">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              {isSidebarOpen && (
                <span className="text-xl font-black tracking-tighter uppercase italic">Axiom</span>
              )}
            </div>
            <div className={`flex items-center ${isSidebarOpen ? 'gap-1' : 'flex-col gap-2'}`}>
              <button 
                onClick={() => setIsAppStarted(false)}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
                title="Go to Home"
              >
                <Layout className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/40 hover:text-white"
              >
                {isSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-2 mt-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-[#bd071c] text-white shadow-[0_0_20px_rgba(189,7,28,0.2)]' 
                    : 'text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {isSidebarOpen && <span className="font-bold text-sm">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 space-y-4">
            {isSidebarOpen && (
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="flex items-center gap-2 mb-2 text-white/40">
                  <Copyright className="w-3 h-3" />
                  <span className="text-[9px] font-black uppercase tracking-widest">Creator Identity</span>
                </div>
                <p className="text-[11px] text-white font-black uppercase tracking-widest leading-relaxed">Usef Aly</p>
                <p className="text-[8px] text-white/20 font-bold uppercase tracking-widest mt-1">© 2026 Axiom Systems</p>
              </div>
            )}
            
            {isSidebarOpen && subscription?.plan === 'free' && (
              <div className="p-4 bg-[#bd071c]/10 border border-[#bd071c]/20 rounded-2xl">
                <div className="flex items-center gap-2 mb-2 text-[#bd071c]">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Upgrade to Pro</span>
                </div>
                <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-3 leading-relaxed">Get AI Insights & Advanced Analytics</p>
                <button 
                  onClick={() => setActiveTab('usage')}
                  className="w-full py-2 bg-[#bd071c] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#bd071c]/80 transition-all"
                >
                  Upgrade Now
                </button>
              </div>
            )}
            <div className="pt-4 border-t border-white/10">
              <PerformanceControls isSidebarOpen={isSidebarOpen} />
            </div>
            <button 
              onClick={() => setIsAppStarted(false)}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-white/40 hover:bg-white/5 hover:text-white transition-all"
            >
              <LogOut className="w-5 h-5" />
              {isSidebarOpen && <span className="font-bold text-sm">Exit Dashboard</span>}
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 h-screen overflow-y-auto relative">
          {/* Simulation Mode Banner */}
          <div className="bg-[#bd071c]/5 border-b border-[#bd071c]/10 py-1.5 px-6 flex items-center justify-center gap-3 sticky top-0 z-[100] backdrop-blur-md">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#bd071c] animate-pulse" />
              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-[#bd071c]/80">
                Simulation Mode Active: Data is generated for demonstration purposes.
              </p>
            </div>
          </div>

          {/* Header */}
          <header className="sticky top-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10 p-6 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <ProjectSelector />
              <div className="h-6 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Live Status: Operational</span>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setActiveTab('docs')}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-white/60 hover:text-white hover:bg-white/10 transition-all flex items-center gap-2"
              >
                <Book className="w-3 h-3" />
                Documentation
              </button>
              <button 
                disabled
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest text-white/20 cursor-not-allowed flex items-center gap-2"
              >
                <Activity className="w-3 h-3" />
                Switch to Live Mode (Coming Soon)
              </button>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full">
                <Shield className="w-3 h-3 text-[#bd071c]" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#bd071c]">Enterprise v4.0</span>
              </div>
            </div>
          </header>

          <div className="p-8 max-w-7xl mx-auto">
            <AnimatePresence mode="wait">
              {activeTab === 'dashboard' && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="space-y-8"
                >
                  {isComparing ? (
                    <SessionComparison />
                  ) : (
                    <>
                      <StatsCards />
                      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        <div className="xl:col-span-2 space-y-8">
                          <DashboardChart />
                          <AIInsights />
                        </div>
                        <div className="space-y-8">
                          <SessionManager />
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              )}

              {activeTab === 'webvitals' && (
                <motion.div
                  key="webvitals"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <WebVitalsDashboard />
                </motion.div>
              )}

              {activeTab === 'integration' && (
                <motion.div
                  key="integration"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <IntegrationGuide />
                </motion.div>
              )}

              {activeTab === 'errors' && (
                <motion.div
                  key="errors"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <ErrorTracking />
                </motion.div>
              )}

              {activeTab === 'usage' && (
                <motion.div
                  key="usage"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <UsageStats />
                </motion.div>
              )}

              {activeTab === 'team' && (
                <motion.div
                  key="team"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center justify-center p-24 text-center bg-white/5 border border-white/10 rounded-3xl"
                >
                  <Users className="w-16 h-16 text-white/20 mb-6" />
                  <h2 className="text-3xl font-black mb-4">Team Collaboration</h2>
                  <p className="text-white/40 max-w-md mb-8">
                    Invite your team, manage permissions, and collaborate on performance analysis in real-time.
                  </p>
                  <button className="px-8 py-4 bg-[#bd071c] hover:bg-[#bd071c]/80 rounded-2xl font-black uppercase tracking-widest transition-all shadow-[0_0_30px_rgba(189,7,28,0.3)]">
                    Upgrade to Pro
                  </button>
                </motion.div>
              )}

              {activeTab === 'docs' && (
                <motion.div
                  key="docs"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <Docs />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <footer className="p-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-white/20 text-[10px] font-bold uppercase tracking-widest">
              <Copyright className="w-3 h-3" />
              <span>2026 Axiom. Crafted by Usef Aly.</span>
            </div>
            <div className="flex items-center gap-6 text-white/20 text-[10px] font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Support</a>
            </div>
          </footer>
        </main>
      </div>
    </ErrorBoundary>
  );
}
