import React, { useState, useEffect } from 'react';
import { EmployeeHome } from './components/EmployeeHome';
import { PunchInFlow } from './components/PunchInFlow';
import { AdminLogin } from './components/AdminLogin';
import { AdminLayout } from './components/AdminLayout';
import { StartupWelcomeScreen } from './components/StartupWelcomeScreen';
import { seedInitialDataIfNeeded, type Folder } from './utils/db';
import { loadFaceApiModels } from './utils/biometrics';

type AppMode = 'employee_home' | 'punch_in' | 'admin';

export default function App() {
  // showWelcome: the welcome overlay is still on screen (it stays during the zoom)
  // entered: the main app is rendered behind it (starts when the zoom begins)
  const [showWelcome, setShowWelcome] = useState<boolean>(true);
  const [entered, setEntered] = useState<boolean>(false);
  const [isReady, setIsReady] = useState<boolean>(false);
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
          onContinue={() => setEntered(true)}
          onFinished={() => setShowWelcome(false)}
        />
      )}

      <div className={entered ? 'omni-app-enter' : ''}>
      {/* 1. EMPLOYEE HOME SCREEN */}
      {entered && mode === 'employee_home' && (
        <EmployeeHome
          onSelectFolder={(folder) => {
            setSelectedFolder(folder);
            setMode('punch_in');
          }}
          onOpenAdmin={() => setShowAdminLogin(true)}
        />
      )}

      {/* 2. PUNCH-IN FLOW (FACE SCAN -> MATCH INFO -> APPROVE -> STATUS) */}
      {entered && mode === 'punch_in' && selectedFolder && (
        <PunchInFlow
          folder={selectedFolder}
          onBack={() => {
            setSelectedFolder(null);
            setMode('employee_home');
          }}
        />
      )}

      {/* 3. ADMIN MANAGEMENT (MICROSOFT WORD-STYLE RIBBON UI) */}
      {entered && mode === 'admin' && (
        <AdminLayout
          onExitAdmin={() => {
            setMode('employee_home');
          }}
        />
      )}

      </div>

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
