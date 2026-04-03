/**
 * Project Name: Axiom
 * Developer: Usef Aly
 * Email: usifali99@gmail.com
 * Description: Landing page for the Axiom performance monitoring platform.
 */
import React from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Shield, 
  Activity, 
  Code, 
  Users, 
  Cpu, 
  Globe, 
  ArrowRight, 
  Check,
  Star,
  Terminal,
  BarChart3,
  Layout,
  Book
} from 'lucide-react';
import { Docs } from './Docs';

interface LandingPageProps {
  onStartTrial: () => void;
  onTryDemo: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onStartTrial, onTryDemo }) => {
  const features = [
    {
      title: "Real-time Monitoring",
      description: "Monitor FPS, LCP, FCP, and TTFB with millisecond precision. Zero-latency telemetry for your web apps.",
      icon: Activity,
      color: "#bd071c"
    },
    {
      title: "Error & Exception Tracking",
      description: "Capture every JavaScript exception with full stack traces and browser metadata automatically.",
      icon: Shield,
      color: "#ffffff"
    },
    {
      title: "Multi-Project Dashboard",
      description: "Manage performance for all your client sites and production apps from a single unified workspace.",
      icon: Layout,
      color: "#bd071c"
    },
    {
      title: "AI-Powered Insights",
      description: "Our neural engine identifies performance bottlenecks and suggests specific code fixes in real-time.",
      icon: Cpu,
      color: "#ffffff"
    },
    {
      title: "Local Collaboration",
      description: "Share performance sessions within your local network. Export benchmark results and performance snapshots instantly.",
      icon: Users,
      color: "#bd071c"
    },
    {
      title: "High-Performance Engine",
      description: "Our ultra-lightweight tracking script ensures minimal impact on your site's performance.",
      icon: Globe,
      color: "#ffffff"
    }
  ];

  const steps = [
    { title: "Sign Up", desc: "Create your Axiom account in seconds." },
    { title: "Embed Script", desc: "Add our 1KB script to your site's head." },
    { title: "Monitor", desc: "Watch live metrics flow into your dashboard." },
    { title: "Share & Export", desc: "Collaborate and share live session snapshots." }
  ];

  const plans = [
    {
      name: "Free",
      price: "0",
      desc: "Perfect for side projects",
      features: ["1 Project", "24h Data Retention", "Basic Metrics", "Community Support"],
      cta: "Get Started",
      highlight: false
    },
    {
      name: "Pro",
      price: "49",
      desc: "For professional developers",
      features: ["10 Projects", "30-day Data Retention", "AI Insights", "Priority Support", "Advanced Analytics"],
      cta: "Start Monitoring",
      highlight: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large scale teams",
      features: ["Unlimited Projects", "1-year Data Retention", "Custom Alerts", "Dedicated Account Manager", "SLA Guarantee"],
      cta: "Contact Sales",
      highlight: false
    }
  ];

  return (
    <div className="bg-[#0a0a0a] text-white font-sans selection:bg-[#bd071c] selection:text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#bd071c] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(189,7,28,0.4)]">
              <Zap className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-xl font-black tracking-tighter uppercase italic">Axiom</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-white/60">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">Insights</a>
            <a href="#docs" className="hover:text-white transition-colors">Docs</a>
          </div>
          <button 
            onClick={onStartTrial}
            className="px-6 py-2.5 bg-[#bd071c] hover:bg-[#bd071c]/80 rounded-full text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(189,7,28,0.2)]"
          >
            Start Monitoring
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-radial-gradient from-[#bd071c]/10 to-transparent opacity-50 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="px-4 py-1.5 bg-[#bd071c]/10 border border-[#bd071c]/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em] text-[#bd071c] mb-8 inline-block">
              Now in Public Beta v4.0
            </span>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.9] mb-8">
              Real-time Performance <br />
              <span className="text-[#bd071c]">Local Monitoring</span>
            </h1>
            <p className="text-xl text-white/40 max-w-2xl mx-auto mb-12 font-medium leading-relaxed">
              The ultimate performance and error tracking dashboard for modern developers. 
              Monitor Web Vitals, capture exceptions, and optimize your stack with AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button 
                onClick={onStartTrial}
                className="w-full sm:w-auto px-10 py-5 bg-[#bd071c] hover:bg-[#bd071c]/80 rounded-2xl text-sm font-black uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(189,7,28,0.3)] flex items-center justify-center gap-3"
              >
                Start Monitoring <ArrowRight className="w-4 h-4" />
              </button>
              <a 
                href="#about"
                className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest transition-all flex items-center justify-center gap-3"
              >
                Who is this app
              </a>
            </div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-24 relative group"
          >
            <div className="absolute -inset-1 bg-gradient-to-r from-[#bd071c] to-white/20 rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-[#0a0a0a] border border-white/10 rounded-[2rem] overflow-hidden shadow-2xl">
              <div className="h-10 bg-white/5 border-b border-white/10 flex items-center px-6 gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="ml-4 h-4 w-48 bg-white/5 rounded-full" />
              </div>
              <div className="w-full aspect-video bg-gradient-to-br from-black to-[#0a0a0a] p-12 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(189,7,28,0.05)_0%,transparent_70%)]" />
                <div className="grid grid-cols-3 gap-8 w-full max-w-4xl relative z-10">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="h-32 bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col justify-between">
                      <div className="w-8 h-2 bg-white/10 rounded-full" />
                      <div className="w-16 h-8 bg-[#bd071c]/20 rounded-lg" />
                    </div>
                  ))}
                  <div className="col-span-3 h-48 bg-white/5 border border-white/10 rounded-2xl p-6 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-end">
                      <div className="w-full h-1/2 bg-gradient-to-t from-[#bd071c]/10 to-transparent" />
                    </div>
                    <div className="relative z-10 w-24 h-4 bg-white/10 rounded-full mb-4" />
                    <div className="w-full h-24 border-b border-white/10 flex items-end gap-1">
                      {[...Array(20)].map((_, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-[#bd071c]/40 rounded-t-sm" 
                          style={{ height: `${Math.random() * 80 + 20}%` }} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section (Who is this app) */}
      <section id="about" className="py-32 px-6 bg-[#bd071c]/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
                  Who is <span className="text-[#bd071c]">this app</span> for?
                </h2>
                <p className="text-xl text-white/60 font-medium leading-relaxed">
                  Axiom was born from the need for a truly real-time, high-fidelity performance monitoring solution that doesn't compromise on speed or developer experience.
                </p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl">
                  <h4 className="text-[#bd071c] font-black uppercase italic mb-2">The Idea</h4>
                  <p className="text-sm text-white/40 leading-relaxed">To provide developers with a "Formula 1" style telemetry dashboard for their web applications, where every millisecond is visible and actionable.</p>
                </div>
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl">
                  <h4 className="text-[#bd071c] font-black uppercase italic mb-2">Why developed</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Existing tools often have high latency or complex setups. Axiom is designed to be integrated in 60 seconds with zero configuration overhead.</p>
                </div>
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl">
                  <h4 className="text-[#bd071c] font-black uppercase italic mb-2">How it works</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Our ultra-lightweight 1KB script captures metrics locally and streams them directly to your dashboard using high-frequency data pipelines.</p>
                </div>
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl">
                  <h4 className="text-[#bd071c] font-black uppercase italic mb-2">Target Users</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Performance-obsessed developers, high-traffic SaaS platforms, and teams that demand instant visibility into their production environment.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-[#bd071c] to-transparent rounded-full opacity-20 blur-[100px] absolute -inset-20" />
              <div className="relative p-8 bg-white/5 border border-white/10 rounded-[3rem] backdrop-blur-3xl">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#bd071c] flex items-center justify-center">
                      <Star className="w-6 h-6 text-white fill-white" />
                    </div>
                    <h3 className="text-2xl font-black uppercase italic">Our Goal</h3>
                  </div>
                  <p className="text-lg text-white/80 leading-relaxed">
                    To eliminate the "blind spot" in web performance. We believe that if you can't see it in real-time, you can't fix it in real-time. Axiom is the lens through which you see your app's true heartbeat.
                  </p>
                  <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center gap-3 text-[#bd071c]">
                      <Check className="w-5 h-5" />
                      <span className="font-black uppercase tracking-widest text-xs">Zero Latency Telemetry</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
              Built for <span className="text-[#bd071c]">High-Performance</span> Teams
            </h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Everything you need to ship faster and more reliably.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="p-8 bg-white/5 border border-white/10 rounded-3xl hover:border-[#bd071c]/40 transition-all group"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-8 bg-white/5 border border-white/10 group-hover:bg-[#bd071c]/10 group-hover:border-[#bd071c]/20 transition-all`}>
                  <feature.icon className="w-7 h-7" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-black uppercase italic mb-4">{feature.title}</h3>
                <p className="text-white/40 leading-relaxed font-medium">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-12">
                From Zero to <br />
                <span className="text-[#bd071c]">Insights in 60s</span>
              </h2>
              <div className="space-y-8">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center shrink-0 font-black italic text-[#bd071c] bg-white/5">
                      0{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-xl font-black uppercase italic mb-2">{step.title}</h4>
                      <p className="text-white/40 font-medium">{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-black border border-white/10 rounded-3xl p-8 font-mono text-sm shadow-2xl">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                  <span className="ml-2 text-white/20 uppercase text-[10px] font-bold tracking-widest">axiom-integration.html</span>
                </div>
                <div className="space-y-2">
                  <p className="text-white/40">&lt;!-- Axiom Performance Tracker --&gt;</p>
                  <p className="text-white/80">&lt;script</p>
                  <p className="pl-4 text-[#bd071c]">src="axiom-tracker.js"</p>
                  <p className="pl-4 text-[#bd071c]">data-api-key="ax_prod_829102"</p>
                  <p className="text-white/80">&gt;&lt;/script&gt;</p>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#bd071c]/20 blur-[100px] -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="plans" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
              Simple, <span className="text-[#bd071c]">Transparent</span> Plans
            </h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Scale your performance monitoring as you grow.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, idx) => (
              <div 
                key={idx}
                className={`p-10 rounded-[2.5rem] border transition-all flex flex-col ${
                  plan.highlight 
                    ? 'bg-[#bd071c] border-[#bd071c] shadow-[0_0_50px_rgba(189,7,28,0.2)]' 
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                <h3 className="text-2xl font-black uppercase italic mb-2">{plan.name}</h3>
                <p className={`text-sm font-bold uppercase tracking-widest mb-8 ${plan.highlight ? 'text-white/80' : 'text-white/40'}`}>
                  {plan.desc}
                </p>
                <div className="mb-10">
                  <span className="text-6xl font-black tracking-tighter italic">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-sm font-bold uppercase tracking-widest ml-2">/mo</span>}
                </div>
                <div className="space-y-4 mb-12 flex-1">
                  {plan.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-3">
                      <Check className={`w-4 h-4 ${plan.highlight ? 'text-white' : 'text-[#bd071c]'}`} />
                      <span className="text-sm font-bold uppercase tracking-widest">{feat}</span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={onStartTrial}
                  className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all ${
                    plan.highlight 
                      ? 'bg-white text-[#bd071c] hover:bg-white/90' 
                      : 'bg-white/5 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  Start Monitoring
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[1, 2].map((i) => (
              <div key={i} className="p-10 bg-black border border-white/10 rounded-[2.5rem]">
                <div className="flex gap-1 mb-8">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-[#bd071c] fill-[#bd071c]" />)}
                </div>
                <p className="text-xl font-medium italic leading-relaxed mb-8">
                  "Axiom has completely transformed how we handle production errors. The real-time FPS and Web Vitals tracking allowed us to identify a critical rendering bottleneck that was costing us 15% in conversion rates."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10" />
                  <div>
                    <h5 className="font-black uppercase italic">Axiom User</h5>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">Lead Engineer @ Local Dev Team</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Documentation Section */}
      <section id="docs" className="py-32 px-6 bg-white/[0.02] border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-6">
              Axiom <span className="text-[#bd071c]">Documentation</span>
            </h2>
            <p className="text-white/40 font-bold uppercase tracking-widest text-sm">Everything you need to know about the Axiom simulation engine.</p>
          </div>

          <Docs />
        </div>
      </section>

      {/* Footer CTA */}
      <footer className="py-32 px-6 text-center border-t border-white/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-8">
            Ready to <span className="text-[#bd071c]">Optimize?</span>
          </h2>
          <p className="text-white/40 text-lg font-medium mb-12">
            Join 2,000+ developers monitoring their web performance with Axiom. 
            Start your 14-day free trial today. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <button 
              onClick={onStartTrial}
              className="w-full sm:w-auto px-12 py-6 bg-[#bd071c] hover:bg-[#bd071c]/80 rounded-2xl text-sm font-black uppercase tracking-widest transition-all shadow-[0_0_40px_rgba(189,7,28,0.3)]"
            >
              Start Monitoring
            </button>
            <button className="w-full sm:w-auto px-12 py-6 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-black uppercase tracking-widest transition-all">
              Talk to Sales
            </button>
          </div>
          <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-[#bd071c]" />
              <span className="text-sm font-black tracking-tighter uppercase italic">Axiom</span>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/20">
              © 2026 Axiom. Crafted by Usef Aly.
            </p>
            <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-white/40">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
