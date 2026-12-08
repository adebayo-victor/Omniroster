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

// Feature spotlight tour (milliseconds)
const TOUR_START = 1000; // pause after the page settles before the tour begins
const TOUR_STEP = 3800; // how long each feature is spotlighted
const POP_MS = 5200; // how long a tapped feature stays highlighted
const STREAK_EVERY = 9000; // how often the light streak sweeps across the cards

const FEATURES = [
  {
    icon: Camera,
    title: 'Face-Verified Punch-Ins',
    desc: 'Secure facial recognition with 4-digit PIN fallback.',
    plain: 'Staff look at the camera to sign in. If the face is not recognised, they can type a 4-digit PIN instead.',
  },
  {
    icon: Sparkles,
    title: 'Automated Rosters',
    desc: 'CSP constraint solver for intelligent shift scheduling.',
    plain: 'Tell it who is available and the rules, and it builds the shift schedule for you. No more guesswork.',
  },
  {
    icon: Users,
    title: 'Organised Profiles',
    desc: 'Centralised staff directory and role management.',
    plain: 'Every worker and their role lives in one tidy list, so you find anyone in seconds.',
  },
  {
    icon: FileText,
    title: 'Professional Reports',
    desc: 'Vector PDF reports and Excel-compatible CSV exports.',
    plain: 'Turn attendance into a neat PDF or an Excel file with one tap, ready to print or share.',
  },
  {
    icon: WifiOff,
    title: 'Offline-First PWA',
    desc: 'Air-gapped IndexedDB storage for seamless field work.',
    plain: 'No internet? No problem. It keeps working and saves everything on your own device.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Encrypted',
    desc: 'Master admin PIN protection and AES-256 local encryption.',
    plain: 'Your records are locked on the device, and the admin area needs a secret PIN to open.',
  },
];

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

  // ---------------- Feature spotlight tour ----------------
  const [contentSettled, setContentSettled] = useState<boolean>(reducedRef.current);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [tourDone, setTourDone] = useState(false);
  const [streakKey, setStreakKey] = useState(0);
  const tourTimers = useRef<number[]>([]);
  const popTimer = useRef<number | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stopTour = useCallback(() => {
    tourTimers.current.forEach((id) => window.clearTimeout(id));
    tourTimers.current = [];
  }, []);

  // Once the opening animation has finished, let bubbles float above the cards
  useEffect(() => {
    if (phase !== 'content' || contentSettled) return;
    const id = window.setTimeout(() => setContentSettled(true), 1000);
    return () => window.clearTimeout(id);
  }, [phase, contentSettled]);

  // Auto tour: spotlight each feature in turn, then fire the light streak
  useEffect(() => {
    if (!contentSettled || reducedRef.current || exiting || tourDone) return;
    const timers: number[] = [];
    FEATURES.forEach((_, i) => {
      timers.push(window.setTimeout(() => setActiveIdx(i), TOUR_START + i * TOUR_STEP));
    });
    timers.push(
      window.setTimeout(() => {
        setActiveIdx(null);
        setTourDone(true);
        setStreakKey((k) => k + 1);
      }, TOUR_START + FEATURES.length * TOUR_STEP)
    );
    tourTimers.current = timers;
    return () => timers.forEach((id) => window.clearTimeout(id));
  }, [contentSettled, exiting, tourDone]);

  // After the tour: the streak of light sweeps across the cards every so often
  useEffect(() => {
    if (!tourDone || exiting || reducedRef.current || activeIdx !== null) return;
    const id = window.setInterval(() => setStreakKey((k) => k + 1), STREAK_EVERY);
    return () => window.clearInterval(id);
  }, [tourDone, exiting, activeIdx]);

  // Bring the highlighted card (and its bubble) into view if it is off screen
  useEffect(() => {
    if (activeIdx === null) return;
    const el = cardRefs.current[activeIdx];
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (r.top < 150 || r.bottom > window.innerHeight - 24) {
      el.scrollIntoView({ behavior: reducedRef.current ? 'auto' : 'smooth', block: 'center' });
    }
  }, [activeIdx]);

  useEffect(() => {
    return () => {
      stopTour();
      if (popTimer.current) window.clearTimeout(popTimer.current);
    };
  }, [stopTour]);

  // Tapping a feature spotlights it (and ends the automatic tour)
  const selectFeature = (idx: number) => {
    if (exiting) return;
    stopTour();
    setTourDone(true);
    setActiveIdx(idx);
    if (popTimer.current) window.clearTimeout(popTimer.current);
    popTimer.current = window.setTimeout(() => {
      setActiveIdx(null);
      setStreakKey((k) => k + 1);
    }, POP_MS);
  };

  // If the person scrolls on their own, stop the automatic tour
  const userTookControl = () => {
    if (tourDone) return;
    stopTour();
    setTourDone(true);
    setActiveIdx(null);
  };


  return (
    <div
      className={`fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col overflow-y-auto selection:bg-sky-500 selection:text-white ${
        phase === 'zoom' ? 'omni-zoom-out' : ''
      }`}
      onWheel={userTookControl}
      onTouchMove={userTookControl}
    >
      {/* Background ambient glows (slow, subtle drift) */}
      <div aria-hidden className="omni-float absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div aria-hidden className="omni-float absolute bottom-10 right-10 w-80 h-80 bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" style={{ animationDelay: '-4s' }} />

      {/* Warm glow at the top: warms up when the content arrives, pulling the eye to the brand */}
      <div
        aria-hidden
        className={`absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[22rem] pointer-events-none transition-opacity duration-[2200ms] ease-out ${
          contentOpen && !exiting ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className="omni-warm w-full h-full"
          style={{
            background:
              'radial-gradient(ellipse 55% 100% at 50% 0%, rgba(251,191,36,0.30) 0%, rgba(249,115,22,0.13) 38%, rgba(249,115,22,0) 72%)',
          }}
        />
      </div>

      <div className="relative z-10 flex-1 flex flex-col px-6 sm:px-10 py-6">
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
                      <span className="text-amber-300 font-mono text-xs sm:text-sm px-2 py-0.5 rounded-full bg-amber-400/10 border border-amber-400/40 align-middle">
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
            <div className={`min-h-0 px-1 ${contentSettled ? 'overflow-visible' : 'overflow-hidden'}`}>
              <div
                className={`pt-6 space-y-6 text-center transition-all duration-700 delay-200 ${
                  contentOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="space-y-4">
                  <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-sans text-balance">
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
                  {FEATURES.map((feat, idx) => {
                    const Icon = feat.icon;
                    const isActive = activeIdx === idx && !exiting;
                    return (
                      <div
                        key={idx}
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        className={`relative ${isActive ? 'z-30' : 'z-0'}`}
                      >
                        <button
                          type="button"
                          onClick={() => selectFeature(idx)}
                          aria-expanded={isActive}
                          className={`relative w-full overflow-hidden text-left p-4 rounded-2xl border flex items-start gap-3 group cursor-pointer shadow-sm transition-all duration-500 ${
                            isActive
                              ? 'bg-slate-900 border-amber-400/60 shadow-[0_0_32px_rgba(251,191,36,0.18)] scale-[1.03]'
                              : 'bg-slate-900/80 hover:bg-slate-900 border-slate-800 hover:border-slate-700/80'
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-500 ${
                              isActive
                                ? 'bg-amber-400/15 border-amber-400/40 text-amber-300 scale-110'
                                : 'bg-sky-500/10 border-sky-500/20 text-sky-400 group-hover:scale-110'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <h3
                              className={`text-xs font-bold transition-colors duration-500 ${
                                isActive ? 'text-amber-200' : 'text-white group-hover:text-sky-300'
                              }`}
                            >
                              {feat.title}
                            </h3>
                            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{feat.desc}</p>
                          </div>

                          {/* "Look here" ping */}
                          {isActive && (
                            <span aria-hidden className="absolute top-2.5 right-2.5 flex h-2.5 w-2.5">
                              <span className="omni-ping absolute inline-flex h-full w-full rounded-full bg-amber-400/70" />
                              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-400" />
                            </span>
                          )}

                          {/* Streak of light travelling card to card */}
                          {streakKey > 0 && !exiting && (
                            <span
                              key={streakKey}
                              aria-hidden
                              className="omni-streak"
                              style={{ animationDelay: `${idx * 160}ms` }}
                            />
                          )}
                        </button>

                        {/* Plain-English bubble */}
                        {isActive && (
                          <div
                            role="status"
                            className="omni-pop absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-[min(18rem,calc(100vw-3rem))] rounded-xl border border-amber-400/30 bg-slate-800 px-3.5 py-2.5 text-left shadow-2xl shadow-black/40"
                          >
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                              In plain English
                            </p>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-slate-100">{feat.plain}</p>
                            <span
                              aria-hidden
                              className="absolute left-1/2 -translate-x-1/2 -bottom-1.5 h-3 w-3 rotate-45 border-b border-r border-amber-400/30 bg-slate-800"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-slate-500">Tap any feature to see what it means in plain English.</p>

                <div className="flex flex-col items-center gap-3">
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
