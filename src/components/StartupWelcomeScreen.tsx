import React, { useState, useEffect, useRef, useCallback } from 'react';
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

// ---------------------------------------------------------------------------
// Branding (change these two lines if you ever need to)
// ---------------------------------------------------------------------------
const LOGO_SRC = '/pwa-192x192.png'; // same image used as the web/app icon
const POWERED_BY_NAME = 'Deck Lights';

// ---------------------------------------------------------------------------
// Animation timeline (milliseconds)
// ---------------------------------------------------------------------------
const T_REVEAL = 1000; // logo has appeared -> logo slides left, name slides out
const T_CONTENT = 2200; // name is out -> tagline, features and button come in
const T_POWERED_HOLD = 2600; // "Powered by" is shown this long before zooming
const T_ZOOM = 800; // length of the zoom into the main page

type Phase = 'logo' | 'reveal' | 'content' | 'poweredBy' | 'zoom';

interface StartupWelcomeScreenProps {
  onContinue: () => void; // called when the zoom starts (main page renders behind)
  onFinished?: () => void; // called when the zoom is over (this screen can be removed)
  isReady: boolean;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const StartupWelcomeScreen: React.FC<StartupWelcomeScreenProps> = ({
  onContinue,
  onFinished,
  isReady,
}) => {
  const reducedRef = useRef<boolean>(prefersReducedMotion());
  const [phase, setPhase] = useState<Phase>(reducedRef.current ? 'content' : 'logo');
  const [waitingForReady, setWaitingForReady] = useState(false);

  const exitingRef = useRef(false);
  const exitTimers = useRef<number[]>([]);
  const onContinueRef = useRef(onContinue);
  const onFinishedRef = useRef(onFinished);
  onContinueRef.current = onContinue;
  onFinishedRef.current = onFinished;

  // Intro: logo -> reveal name -> show content
  useEffect(() => {
    if (reducedRef.current) return;
    const t1 = window.setTimeout(() => setPhase('reveal'), T_REVEAL);
    const t2 = window.setTimeout(() => setPhase('content'), T_CONTENT);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Clear any exit timers if this screen is removed
  useEffect(() => {
    return () => {
      exitTimers.current.forEach((id) => window.clearTimeout(id));
      exitTimers.current = [];
    };
  }, []);

  // Exit: "Powered by ..." -> zoom into the main page
  const startExit = useCallback(() => {
    if (exitingRef.current) return;
    exitingRef.current = true;

    if (reducedRef.current) {
      onContinueRef.current();
      onFinishedRef.current?.();
      return;
    }

    setPhase('poweredBy');
    exitTimers.current.push(
      window.setTimeout(() => {
        setPhase('zoom');
        onContinueRef.current();
        exitTimers.current.push(
          window.setTimeout(() => onFinishedRef.current?.(), T_ZOOM)
        );
      }, T_POWERED_HOLD)
    );
  }, []);

  const handleContinueClick = () => {
    if (isReady) {
      startExit();
    } else {
      setWaitingForReady(true);
    }
  };

  useEffect(() => {
    if (waitingForReady && isReady) {
      startExit();
    }
  }, [waitingForReady, isReady, startExit]);

  const nameRevealed = phase !== 'logo';
  const exiting = phase === 'poweredBy' || phase === 'zoom';
  const contentOpen = phase === 'content' || exiting;

  const features = [
    { icon: Camera, title: 'Face-Verified Punch-Ins', desc: 'Secure facial recognition with 4-digit PIN fallback.' },
    { icon: Sparkles, title: 'Automated Rosters', desc: 'CSP constraint solver for intelligent shift scheduling.' },
    { icon: Users, title: 'Organised Profiles', desc: 'Centralised staff directory and role management.' },
    { icon: FileText, title: 'Professional Reports', desc: 'Vector PDF reports and Excel-compatible CSV exports.' },
    { icon: WifiOff, title: 'Offline-First PWA', desc: 'Air-gapped IndexedDB storage for seamless field work.' },
    { icon: ShieldCheck, title: 'Secure & Encrypted', desc: 'Master admin PIN protection and AES-256 local encryption.' },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col overflow-y-auto selection:bg-sky-500 selection:text-white ${
        phase === 'zoom' ? 'omni-zoom-out' : ''
      }`}
    >
      {/* Background ambient glows (slow, subtle drift) */}
      <div aria-hidden className="omni-float absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div aria-hidden className="omni-float absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" style={{ animationDelay: '-4s' }} />

      <div className="relative z-10 flex-1 flex flex-col px-6 sm:px-10 py-8">
        {/* ============ HERO (logo + name + content) ============ */}
        <div
          className={`my-auto w-full max-w-4xl mx-auto transition-all duration-500 ease-in ${
            exiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          }`}
        >
          {/* Logo lockup: logo slides left while the name slides out to the right */}
          <div className="flex justify-center">
            <div className="relative flex items-center">
              <div className="relative shrink-0">
                <span aria-hidden className="omni-ring absolute inset-0 rounded-2xl border border-sky-400/60" />
                <img
                  src={LOGO_SRC}
                  alt="OmniRoster logo"
                  draggable={false}
                  className="omni-logo-in relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl shadow-[0_0_40px_rgba(56,189,248,0.35)]"
                />
              </div>

              <div
                className={`grid transition-[grid-template-columns] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  nameRevealed ? 'grid-cols-[1fr]' : 'grid-cols-[0fr]'
                }`}
              >
                <div className="min-w-0 overflow-hidden">
                  <div
                    className={`pl-4 sm:pl-5 whitespace-nowrap transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      nameRevealed ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                    }`}
                  >
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                      OmniRoster{' '}
                      <span className="text-sky-300 font-mono text-xs sm:text-sm px-2 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/30 align-middle">
                        OS
                      </span>
                    </h1>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content: grows open beneath the lockup, which glides up as it does */}
          <div
            className={`grid transition-[grid-template-rows] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              contentOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="min-h-0 overflow-hidden px-1">
              <div
                className={`pt-8 space-y-8 text-center transition-all duration-700 delay-200 ${
                  contentOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="space-y-4">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-sans">
                    Your team walks in.{' '}
                    <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                      Attendance takes care of itself.
                    </span>
                  </h2>
                  <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
                    Face-verified attendance, smarter roster management, and organised employee records — all in one place.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-left">
                  {features.map((feat, idx) => {
                    const Icon = feat.icon;
                    return (
                      <div
                        key={idx}
                        className="bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700/80 p-4 rounded-2xl transition-all duration-300 shadow-sm flex items-start gap-3 group"
                      >
                        <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shrink-0 group-hover:scale-110 transition-transform">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-white group-hover:text-sky-300 transition-colors">
                            {feat.title}
                          </h3>
                          <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-col items-center gap-4">
                  <button
                    onClick={handleContinueClick}
                    disabled={waitingForReady || exiting}
                    className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-3 shadow-xl shadow-sky-600/25 cursor-pointer transition-all active:scale-95 disabled:opacity-70"
                  >
                    {waitingForReady ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-sky-100" />
                        <span>Preparing Application Resources...</span>
                      </>
                    ) : isReady ? (
                      <>
                        <span>Continue to OmniRoster OS</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-sky-100" />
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
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-400" />
                        <span>Background Initialisation in Progress</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer
          className={`max-w-4xl mx-auto w-full pt-4 text-center border-t border-slate-900 text-[11px] text-slate-600 transition-opacity duration-700 delay-500 ${
            contentOpen && !exiting ? 'opacity-100' : 'opacity-0'
          }`}
        >
          OmniRoster OS • Air-Gapped Offline-First Biometric Attendance & Roster Management
        </footer>
      </div>

      {/* ============ "POWERED BY" MOMENT ============ */}
      {exiting && (
        <div className="fixed inset-0 z-20 flex flex-col items-center justify-center pointer-events-none">
          <div aria-hidden className="absolute w-72 h-28 bg-amber-500/15 blur-3xl rounded-full" />
          <p
            className="omni-fade-up relative text-[11px] sm:text-xs tracking-[0.4em] uppercase text-slate-500"
            style={{ animationDelay: '150ms' }}
          >
            Powered by
          </p>
          <p
            className="omni-fade-up omni-shimmer-text relative mt-3 text-4xl sm:text-6xl font-black tracking-tight"
            style={{ animationDelay: '400ms' }}
          >
            {POWERED_BY_NAME}
          </p>
          <div
            aria-hidden
            className="omni-beam relative mt-6 h-px w-48 sm:w-72"
            style={{
              animationDelay: '700ms',
              background:
                'linear-gradient(90deg, transparent, #fbbf24 35%, #f97316 50%, #fbbf24 65%, transparent)',
            }}
          />
        </div>
      )}
    </div>
  );
};
