import React from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { motion } from 'motion/react';
import { CreditCard, BarChart3, AlertTriangle, Zap, ShieldCheck, Copy } from 'lucide-react';

export const UsageStats = () => {
  const { usage, subscription, activeProject } = useDashboardStore();

  const currentPlan = subscription?.plan || 'free';
  const planLimits = {
    free: 10000,
    pro: 100000,
    enterprise: 1000000
  };

  const limit = planLimits[currentPlan as keyof typeof planLimits];
  const usagePercent = Math.min(100, ((usage?.requestCount || 0) / limit) * 100);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Plan Card */}
        <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
            <Zap className="w-24 h-24 text-[#bd071c]" />
          </div>
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#bd071c]/10 rounded-xl flex items-center justify-center border border-[#bd071c]/20">
                <ShieldCheck className="w-5 h-5 text-[#bd071c]" />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase italic tracking-tight">Current Plan</h3>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Billing Cycle: Monthly</p>
              </div>
            </div>

            <div className="mb-8">
              <span className="text-5xl font-black uppercase italic tracking-tighter text-[#bd071c]">{currentPlan}</span>
              <p className="text-white/40 text-sm mt-2 font-bold uppercase tracking-widest">Active Subscription</p>
            </div>
          </div>

          <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest transition-all">
            <CreditCard className="w-4 h-4" />
            Manage Billing
          </button>
        </div>

        {/* Usage Card */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center border border-white/10">
                <BarChart3 className="w-5 h-5 text-white/40" />
              </div>
              <div>
                <h3 className="text-xl font-black uppercase italic tracking-tight">API Usage</h3>
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Requests this month</p>
              </div>
            </div>
            <div className="text-right">
              <span className="text-3xl font-black tabular-nums">
                {usage?.requestCount?.toLocaleString() || 0}
                <span className="text-sm opacity-40 ml-2">/ {limit.toLocaleString()}</span>
              </span>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                <span className="text-white/40">Monthly Quota</span>
                <span className={usagePercent > 90 ? 'text-[#bd071c]' : 'text-white/40'}>{usagePercent.toFixed(1)}%</span>
              </div>
              <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10 p-0.5">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${usagePercent}%` }}
                  className={`h-full rounded-full ${usagePercent > 90 ? 'bg-[#bd071c]' : 'bg-white'}`}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Error Rate</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black tabular-nums">
                    {((usage?.errorCount || 0) / (usage?.requestCount || 1) * 100).toFixed(2)}%
                  </span>
                  <AlertTriangle className="w-4 h-4 text-[#bd071c]" />
                </div>
              </div>
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Avg Latency</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-black tabular-nums">124ms</span>
                  <Zap className="w-4 h-4 text-white/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* API Key Management */}
      <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-xl font-black uppercase italic tracking-tight">API Access</h3>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">Secure credentials for {activeProject?.name}</p>
          </div>
          <button className="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all">
            Rotate Key
          </button>
        </div>

        <div className="flex items-center gap-4 p-6 bg-black border border-white/10 rounded-2xl group">
          <code className="flex-1 font-mono text-sm text-white/60 truncate">
            {activeProject?.apiKey || 'No API Key generated'}
          </code>
          <button 
            onClick={() => navigator.clipboard.writeText(activeProject?.apiKey || '')}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
          >
            <Copy className="w-4 h-4" />
          </button>
        </div>
        
        <div className="mt-6 flex items-center gap-2 text-[#bd071c]">
          <AlertTriangle className="w-4 h-4" />
          <p className="text-[10px] font-bold uppercase tracking-widest">Keep this key secret. Never expose it in client-side code.</p>
        </div>
      </div>
    </div>
  );
};
