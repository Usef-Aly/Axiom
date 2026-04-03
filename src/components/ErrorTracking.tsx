import React, { useState, useEffect } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { AlertCircle, Terminal, Globe, Monitor, Clock, ChevronRight, Trash2, Search, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ErrorLog } from '../types';

export const ErrorTracking = () => {
  const { activeProject } = useDashboardStore();
  const [errors, setErrors] = useState<ErrorLog[]>([]);
  const [selectedError, setSelectedError] = useState<ErrorLog | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!activeProject) return;

    // Simulate local error logs for the project
    const mockErrors: ErrorLog[] = [
      {
        id: 'err-1',
        projectId: activeProject.id,
        message: 'Uncaught TypeError: Cannot read property "undefined" of null',
        stack: 'TypeError: Cannot read property "undefined" of null\n    at main.js:45:12\n    at Array.forEach (<anonymous>)',
        url: 'axiom://local/app',
        timestamp: Date.now() - 3600000,
        browser: 'Chrome 123.0.0',
        os: 'macOS 14.4'
      },
      {
        id: 'err-2',
        projectId: activeProject.id,
        message: 'ReferenceError: axiom is not defined',
        stack: 'ReferenceError: axiom is not defined\n    at index.html:12:1\n    at dispatchEvent (events.js:12:3)',
        url: 'axiom://local/app',
        timestamp: Date.now() - 7200000,
        browser: 'Firefox 124.0',
        os: 'Windows 11'
      }
    ];

    setErrors(mockErrors);
  }, [activeProject]);

  const handleDelete = (id: string) => {
    setErrors(prev => prev.filter(e => e.id !== id));
    if (selectedError?.id === id) setSelectedError(null);
  };

  const filteredErrors = errors.filter(e => 
    e.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.url.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!activeProject) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center bg-white/5 border border-white/10 rounded-2xl">
        <AlertCircle className="w-12 h-12 text-white/20 mb-4" />
        <h3 className="text-xl font-bold mb-2">No Project Selected</h3>
        <p className="text-white/60 max-w-md">
          Select a project to view captured JavaScript errors and runtime exceptions.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-1">Error Tracking</h2>
          <p className="text-white/60">Real-time JavaScript exceptions and promise rejections.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search errors..."
              className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm focus:outline-none focus:border-[#bd071c] transition-colors"
            />
          </div>
          <button className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors">
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {loading ? (
            <div className="p-12 text-center text-white/40 italic">Loading errors...</div>
          ) : filteredErrors.length === 0 ? (
            <div className="p-12 text-center bg-white/5 border border-white/10 rounded-2xl text-white/40 italic">
              No errors captured yet. Everything looks clean!
            </div>
          ) : (
            filteredErrors.map((error) => (
              <motion.div
                key={error.id}
                layoutId={error.id}
                onClick={() => setSelectedError(error)}
                className={`p-4 rounded-xl border transition-all cursor-pointer group ${
                  selectedError?.id === error.id 
                    ? 'bg-[#bd071c]/10 border-[#bd071c]/30' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2 py-0.5 bg-red-500/20 text-red-500 text-[10px] font-bold uppercase tracking-widest rounded">
                        Error
                      </span>
                      <span className="text-xs text-white/40 font-mono truncate">
                        {new Date(error.timestamp).toLocaleString()}
                      </span>
                    </div>
                    <h3 className="font-bold text-white truncate group-hover:text-[#bd071c] transition-colors">
                      {error.message}
                    </h3>
                    <p className="text-xs text-white/40 truncate font-mono mt-1">
                      {error.url}
                    </p>
                  </div>
                  <ChevronRight className={`w-5 h-5 text-white/20 transition-transform ${selectedError?.id === error.id ? 'rotate-90' : ''}`} />
                </div>
              </motion.div>
            ))
          )}
        </div>

        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {selectedError ? (
              <motion.div
                key={selectedError.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-6 bg-white/5 border border-white/10 rounded-2xl sticky top-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold">Error Details</h3>
                  <button 
                    onClick={() => handleDelete(selectedError.id)}
                    className="p-2 text-white/40 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-2">Message</label>
                    <p className="text-sm font-bold text-red-400 leading-relaxed">
                      {selectedError.message}
                    </p>
                  </div>

                  {selectedError.stack && (
                    <div>
                      <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-2">Stack Trace</label>
                      <pre className="p-3 bg-black rounded-lg border border-white/10 text-[10px] font-mono text-white/60 overflow-x-auto max-h-48">
                        {selectedError.stack}
                      </pre>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-2 text-white/40 mb-1">
                        <Monitor className="w-3 h-3" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Browser</span>
                      </div>
                      <p className="text-xs font-bold">{selectedError.browser || 'Unknown'}</p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex items-center gap-2 text-white/40 mb-1">
                        <Globe className="w-3 h-3" />
                        <span className="text-[10px] font-bold uppercase tracking-widest">OS</span>
                      </div>
                      <p className="text-xs font-bold">{selectedError.os || 'Unknown'}</p>
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold block mb-2">URL</label>
                    <div className="flex items-center gap-2 p-2 bg-black rounded-lg border border-white/10">
                      <Globe className="w-3 h-3 text-white/20" />
                      <span className="text-[10px] font-mono text-white/60 truncate">{selectedError.url}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="p-12 text-center bg-white/5 border border-white/10 border-dashed rounded-2xl text-white/20 italic">
                Select an error to view full details and stack trace.
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
