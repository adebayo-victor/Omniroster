import React, { useState, useEffect } from 'react';
import {
  Camera,
  Sparkles,
  Users,
  FileText,
  WifiOff,
  ShieldCheck,
  ArrowRight,
  Loader2,
  CheckCircle2,
} from 'lucide-react';

interface StartupWelcomeScreenProps {
  onContinue: () => void;
  isReady: boolean;
}

export const StartupWelcomeScreen: React.FC<StartupWelcomeScreenProps> = ({ onContinue, isReady }) => {
  const [animState, setAnimState] = useState<'initial' | 'animating' | 'settled'>('initial');
  const [waitingForReady, setWaitingForReady] = useState(false);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setAnimState('settled');
      return;
    }

    const timer1 = setTimeout(() => {
      setAnimState('animating');
    }, 150);

    const timer2 = setTimeout(() => {
      setAnimState('settled');
    }, 900);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  const handleContinueClick = () => {
    if (isReady) {
      onContinue();
    } else {
      setWaitingForReady(true);
    }
  };

  useEffect(() => {
    if (waitingForReady && isReady) {
      onContinue();
    }
  }, [waitingForReady, isReady, onContinue]);

  const features = [
    {
      icon: Camera,
      title: 'Face-Verified Punch-Ins',
      desc: 'Secure facial recognition with 4-digit PIN fallback.',
    },
    {
      icon: Sparkles,
      title: 'Automated Rosters',
      desc: 'CSP constraint solver for intelligent shift scheduling.',
    },
    {
      icon: Users,
      title: 'Organised Profiles',
      desc: 'Centralised staff directory and role management.',
    },
    {
      icon: FileText,
      title: 'Professional Reports',
      desc: 'Vector PDF reports and Excel-compatible CSV exports.',
    },
    {
      icon: WifiOff,
      title: 'Offline-First PWA',
      desc: 'Air-gapped IndexedDB storage for seamless field work.',
    },
    {
      icon: ShieldCheck,
      title: 'Secure & Encrypted',
      desc: 'Master admin PIN protection and AES-256 local encryption.',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-y-auto selection:bg-blue-500 selection:text-white">
      {/* Background ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Top / Center Hero Section */}
      <div className="max-w-4xl mx-auto w-full my-auto py-8 space-y-8 relative z-10">
        {/* Animated Logo-to-Brand Header */}
        <div
          className={`flex items-center transition-all duration-700 ease-out ${
            animState === 'initial'
              ? 'justify-center translate-y-8 opacity-0'
              : 'justify-start translate-y-0 opacity-100'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div
              className={`transition-all duration-700 overflow-hidden ${
                animState === 'initial' ? 'max-w-0 opacity-0' : 'max-w-xs opacity-100'
              }`}
            >
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white whitespace-nowrap">
                OmniRoster <span className="text-blue-400 font-mono text-sm px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 ml-1">OS</span>
              </h1>
            </div>
          </div>
        </div>

        {/* Tagline & Description */}
        <div
          className={`space-y-4 transition-all duration-700 delay-200 ${
            animState === 'initial' ? 'translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-sans">
            Your team walks in.{' '}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Attendance takes care of itself.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
            Face-verified attendance, smarter roster management, and organised employee records — all in one place.
          </p>
        </div>

        {/* 6 Compact Feature Highlights Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2 transition-all duration-700 delay-300 ${
            animState === 'initial' ? 'translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 p-4 rounded-2xl transition-all duration-300 shadow-sm flex items-start gap-3 group"
              >
                <div className="w-8 h-8 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 group-hover:scale-110 transition-transform">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-white group-hover:text-blue-300 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Continue Action Button */}
        <div
          className={`pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 transition-all duration-700 delay-500 ${
            animState === 'initial' ? 'translate-y-6 opacity-0' : 'translate-y-0 opacity-100'
          }`}
        >
          <button
            onClick={handleContinueClick}
            disabled={waitingForReady}
            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-3 shadow-xl shadow-blue-600/25 cursor-pointer transition-all active:scale-95 disabled:opacity-70"
          >
            {waitingForReady ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
                <span>Preparing Application Resources...</span>
              </>
            ) : isReady ? (
              <>
                <span>Continue to OmniRoster OS</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-blue-200" />
                <span>Loading Application...</span>
              </>
            )}
          </button>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            {isReady ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                <span>System Ready</span>
              </>
            ) : (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                <span>Background Initialisation in Progress</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto w-full py-4 text-center border-t border-slate-900 text-[11px] text-slate-600 relative z-10">
        OmniRoster OS • Air-Gapped Offline-First Biometric Attendance & Roster Management
      </footer>
    </div>
  );
};
