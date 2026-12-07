import React, { useState, useEffect } from 'react';
import { EmployeeHome } from './components/EmployeeHome';
import { PunchInFlow } from './components/PunchInFlow';
import { AdminLogin } from './components/AdminLogin';
import { AdminLayout } from './components/AdminLayout';
import { LicensingAdminApp } from './components/LicensingAdminApp';
import { loadFaceApiModels } from './utils/biometrics';
import type { Folder } from './utils/db';

type AppMode = 'employee_home' | 'punch_in' | 'admin';

export default function App() {
  const isLicensingAdminRoute = window.location.pathname === '/licensing-admin';

  useEffect(() => {
    // Preload face-api models in the background immediately upon app mount for lightning-fast punch-in responsiveness
    loadFaceApiModels().catch((err) => {
      console.warn('[App] Background biometric model preload notice:', err);
    });
  }, []);

  if (isLicensingAdminRoute) {
    return <LicensingAdminApp />;
  }

  const [mode, setMode] = useState<AppMode>('employee_home');
  const [selectedFolder, setSelectedFolder] = useState<Folder | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);

  useEffect(() => {
    // Independent background initialization
    (async () => {
      try {
        await Promise.all([
          seedInitialDataIfNeeded(),
          loadFaceApiModels().catch((err) => {
            console.warn('[App] Background face-api model preload notice:', err);
          }),
        ]);
      } catch (err) {
        console.error('[App] Background initialization error:', err);
      } finally {
        setIsReady(true);
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500 selection:text-white">
      {/* 0. ANIMATED STARTUP WELCOME SCREEN */}
      {showWelcome && (
        <StartupWelcomeScreen
          isReady={isReady}
          onContinue={() => setShowWelcome(false)}
        />
      )}

      {/* 1. EMPLOYEE HOME SCREEN */}
      {!showWelcome && mode === 'employee_home' && (
        <EmployeeHome
          onSelectFolder={(folder) => {
            setSelectedFolder(folder);
            setMode('punch_in');
          }}
          onOpenAdmin={() => setShowAdminLogin(true)}
        />
      )}

      {/* 2. PUNCH-IN FLOW (FACE SCAN -> MATCH INFO -> APPROVE -> STATUS) */}
      {!showWelcome && mode === 'punch_in' && selectedFolder && (
        <PunchInFlow
          folder={selectedFolder}
          onBack={() => {
            setSelectedFolder(null);
            setMode('employee_home');
          }}
        />
      )}

      {/* 3. ADMIN MANAGEMENT (MICROSOFT WORD-STYLE RIBBON UI) */}
      {!showWelcome && mode === 'admin' && (
        <AdminLayout
          onExitAdmin={() => {
            setMode('employee_home');
          }}
        />
      )}

      {/* ADMIN AUTHENTICATION MODAL (WITH FORCED PIN CHANGE ON FIRST RUN) */}
      {showAdminLogin && (
        <AdminLogin
          onLoginSuccess={() => {
            setShowAdminLogin(false);
            setMode('admin');
          }}
          onCancel={() => setShowAdminLogin(false)}
        />
      )}
    </div>
  );
}
