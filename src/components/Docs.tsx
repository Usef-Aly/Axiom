/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Documentation component for Axiom.
 */
import React from 'react';
import { 
  Book, 
  Cpu, 
  Database, 
  Activity, 
  Layers, 
  Zap, 
  Code,
  ArrowRight,
  Terminal
} from 'lucide-react';

export const Docs = () => {
  return (
    <div className="space-y-24">
      {/* A. How Axiom Works */}
      <section id="how-it-works-docs" className="space-y-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-12 h-12 bg-[#bd071c]/20 rounded-2xl flex items-center justify-center border border-[#bd071c]/30">
            <Book className="w-6 h-6 text-[#bd071c]" />
          </div>
          <div>
            <h2 className="text-3xl font-black uppercase italic tracking-tighter">How Axiom Works</h2>
            <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Simulation Engine Overview</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-xl">
            <h3 className="text-xl font-black uppercase italic mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-[#bd071c]" />
              Local Simulation
            </h3>
            <p className="text-white/60 leading-relaxed font-medium mb-6">
              Axiom operates in a fully self-contained **Simulation Mode**. Unlike traditional monitoring tools that require complex backend infrastructure, Axiom generates high-fidelity telemetry data directly within your browser environment.
            </p>
            <ul className="space-y-3">
              {[
                "Zero Backend Dependency: No external servers required.",
                "Local Analytics: All calculations happen on the client-side.",
                "Privacy First: No data ever leaves your machine.",
                "Instant Feedback: Real-time updates with 0ms network latency."
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-xs font-bold text-white/40 uppercase tracking-widest">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#bd071c]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="p-8 bg-black border border-white/10 rounded-[2rem] flex flex-col justify-center">
            <div className="flex items-center gap-2 mb-4">
              <Terminal className="w-4 h-4 text-[#bd071c]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Simulation Logic</span>
            </div>
            <pre className="text-[11px] font-mono text-white/60 leading-relaxed">
              {`// Pseudo-code for Axiom Stream
setInterval(() => {
  const telemetry = {
    fps: generateRandom(55, 60),
    memory: calculateUsage(),
    latency: simulateNetwork(),
    timestamp: Date.now()
  };
  
  store.dispatch(addData(telemetry));
}, 1000);`}
            </pre>
          </div>
        </div>
      </section>

      {/* B. Architecture */}
      <section id="architecture-docs" className="space-y-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-4">System Architecture</h2>
          <p className="text-white/40 text-sm font-medium">A modular, high-performance stack designed for real-time visualization.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "UI Layer",
              desc: "React 18 + Vite for a lightning-fast, responsive interface with Framer Motion animations.",
              icon: Layers,
              color: "#bd071c"
            },
            {
              title: "State Management",
              desc: "Zustand store with persistence, handling high-frequency data updates with minimal re-renders.",
              icon: Database,
              color: "#ffffff"
            },
            {
              title: "Simulation Engine",
              desc: "Custom hooks using high-precision timers to generate realistic telemetry patterns.",
              icon: Cpu,
              color: "#bd071c"
            },
            {
              title: "Visualization",
              desc: "Recharts integration for smooth, GPU-accelerated area charts and live metrics.",
              icon: Activity,
              color: "#ffffff"
            }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:border-[#bd071c]/40 transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-[#bd071c]/10 transition-all">
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <h4 className="text-lg font-black uppercase italic mb-3">{item.title}</h4>
              <p className="text-xs text-white/40 font-medium leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* C. Data Flow */}
      <section id="data-flow-docs" className="p-12 bg-[#bd071c]/5 border border-[#bd071c]/10 rounded-[3rem] relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5">
          <Activity size={200} className="text-[#bd071c]" />
        </div>
        
        <div className="relative z-10">
          <h2 className="text-3xl font-black uppercase italic tracking-tighter mb-12">The Data Lifecycle</h2>
          
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8 md:gap-4">
            {[
              { step: "01", title: "Generate", desc: "Simulation engine creates raw telemetry packets." },
              { step: "02", title: "Store", desc: "Zustand captures and buffers the data stream." },
              { step: "03", title: "Process", desc: "Analytics engine computes averages and trends." },
              { step: "04", title: "Render", desc: "UI components reflect changes in real-time." }
            ].map((item, i) => (
              <React.Fragment key={i}>
                <div className="flex-1 space-y-4">
                  <div className="text-4xl font-black italic text-[#bd071c]/20">{item.step}</div>
                  <h4 className="text-xl font-black uppercase italic">{item.title}</h4>
                  <p className="text-xs text-white/40 font-medium leading-relaxed">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block">
                    <ArrowRight className="w-6 h-6 text-white/10" />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
