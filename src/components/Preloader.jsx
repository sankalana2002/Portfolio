import React, { useEffect, useState } from 'react';
import { Code, Terminal } from 'lucide-react';

export const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setFadeOut(true), 200);
          setTimeout(() => onComplete && onComplete(), 700);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15 + 8);
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0B0F19] text-white transition-opacity duration-500 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex items-center justify-center mb-8">
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-brand-blue via-brand-purple to-brand-cyan animate-spin-slow blur-md opacity-70 absolute" />
        <div className="w-20 h-20 rounded-2xl bg-[#111827] border border-white/15 flex items-center justify-center relative z-10 shadow-2xl">
          <Terminal className="w-10 h-10 text-brand-cyan animate-pulse" />
        </div>
      </div>

      <h1 className="text-2xl font-bold font-sans tracking-tight mb-2 flex items-center gap-2">
        <span className="gradient-text">Sachin Sankalana</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-brand-blue/20 text-brand-blue border border-brand-blue/30 font-mono">
          v2.0
        </span>
      </h1>
      <p className="text-slate-400 text-sm font-mono mb-8">
        Loading Portfolio Engine... {Math.min(progress, 100)}%
      </p>

      {/* Progress Bar Container */}
      <div className="w-64 h-1.5 bg-slate-800 rounded-full overflow-hidden border border-white/10 shadow-inner">
        <div
          className="h-full bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan transition-all duration-200 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
    </div>
  );
};
