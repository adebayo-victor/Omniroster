import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  KeyRound,
  Lock,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  WifiOff,
  Database,
  Cpu,
} from 'lucide-react';

export const SecuritySection: React.FC = () => {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');

  // Individual toggle states for PIN visibility
  const [showCurrentPin, setShowCurrentPin] = useState(false);
  const [showNewPin, setShowNewPin] = useState(false);
  const [showConfirmPin, setShowConfirmPin] = useState(false);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Encryption state
  const [encStatus, setEncStatus] = useState<{ isConfigured: boolean; isUnlocked: boolean } | null>(null);
  const [encryptionPassphrase, setEncryptionPassphrase] = useState('');
  const [encryptionConfirm, setEncryptionConfirm] = useState('');
  const [encLoading, setEncLoading] = useState(false);
  const [encSuccess, setEncSuccess] = useState<string | null>(null);
  const [encError, setEncError] = useState<string | null>(null);

  const checkEncryptionStatus = async () => {
    try {
      const res = await fetch('/api/encryption/status');
      if (res.ok) {
        const data = await res.json();
        setEncStatus(data);
      }
    } catch (err) {
      console.warn('[SecuritySection] Encryption status check failed:', err);
    }
  };

  useEffect(() => {
    checkEncryptionStatus();
  }, []);

  const handleSetupEncryption = async (e: React.FormEvent) => {
    e.preventDefault();
    setEncSuccess(null);
    setEncError(null);

    if (encryptionPassphrase.length < 6) {
      setEncError('Passphrase must be at least 6 characters long.');
      return;
    }
    if (encryptionPassphrase !== encryptionConfirm) {
      setEncError('Passphrases do not match.');
      return;
    }

    setEncLoading(true);
    try {
      const res = await fetch('/api/encryption/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passphrase: encryptionPassphrase }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to configure encryption');

      setEncSuccess('Local data encryption (AES-256-GCM) configured and unlocked successfully.');
      setEncryptionPassphrase('');
      setEncryptionConfirm('');
      await checkEncryptionStatus();
    } catch (err: any) {
      setEncError(err.message || 'Encryption setup error');
    } finally {
      setEncLoading(false);
    }
  };

  const handleUnlockEncryption = async (e: React.FormEvent) => {
    e.preventDefault();
    setEncSuccess(null);
    setEncError(null);

    setEncLoading(true);
    try {
      const res = await fetch('/api/encryption/unlock', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passphrase: encryptionPassphrase }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to unlock database');

      setEncSuccess('Database unlocked successfully. Biometric descriptors and attendance records decrypted in memory.');
      setEncryptionPassphrase('');
      await checkEncryptionStatus();
    } catch (err: any) {
      setEncError(err.message || 'Unlock error');
    } finally {
      setEncLoading(false);
    }
  };

  const handleLockEncryption = async () => {
    setEncSuccess(null);
    setEncError(null);
    try {
      const res = await fetch('/api/encryption/lock', { method: 'POST' });
      if (res.ok) {
        setEncSuccess('Database locked successfully. In-memory encryption key cleared.');
        await checkEncryptionStatus();
      }
    } catch (err: any) {
      setEncError('Failed to lock database');
    }
  };

  const handleUpdatePin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (currentPin.length !== 4) {
      setErrorMsg('Current PIN must be 4 digits.');
      return;
    }

    if (newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
      setErrorMsg('New PIN must be exactly 4 numeric digits.');
      return;
    }

    if (newPin !== confirmPin) {
      setErrorMsg('New PIN and Confirmation PIN do not match.');
      return;
    }

    setLoading(true);
    try {
      // 1. Verify current PIN first
      const authRes = await fetch('/api/auth/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: currentPin }),
      });

      if (!authRes.ok) {
        throw new Error('Current Master PIN is incorrect.');
      }

      // 2. Update PIN via Loopback API
      const updateRes = await fetch('/api/settings/pin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: newPin }),
      });

      if (!updateRes.ok) {
        const errData = await updateRes.json().catch(() => ({}));
        throw new Error(errData.error || 'Failed to update Master PIN.');
      }

      setSuccessMsg('Master Admin PIN successfully updated and stored in local database.');
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
    } catch (err: unknown) {
      setErrorMsg(err instanceof Error ? err.message : 'PIN update error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Top Header Card */}
      <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 dark:text-white text-base">
              Security & Admin Credentials
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Manage Master Administrator PIN and local data encryption
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          <ShieldCheck className="w-3.5 h-3.5" />
          Air-Gapped Standalone
        </span>
      </div>

      {/* PIN Change Form Card */}
      <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1 flex items-center gap-2">
          <KeyRound className="w-4 h-4 text-blue-600" />
          Change Master Administrator PIN
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-5">
          The 4-digit Master PIN grants immediate administrative access to all shift folders, attendance ledger, and employee enrollments.
        </p>

        {successMsg && (
          <div className="mb-4 p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {errorMsg && (
          <div className="mb-4 p-3.5 rounded-lg bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleUpdatePin} className="space-y-4 max-w-md">
          {/* Current PIN */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Current Master PIN *
            </label>
            <div className="relative">
              <input
                type={showCurrentPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={4}
                required
                value={currentPin}
                onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full pl-3 pr-10 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-mono tracking-widest text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowCurrentPin(!showCurrentPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title={showCurrentPin ? 'Hide PIN' : 'Reveal PIN'}
              >
                {showCurrentPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* New PIN */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              New 4-Digit PIN *
            </label>
            <div className="relative">
              <input
                type={showNewPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={4}
                required
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full pl-3 pr-10 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-mono tracking-widest text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowNewPin(!showNewPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title={showNewPin ? 'Hide PIN' : 'Reveal PIN'}
              >
                {showNewPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm New PIN */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Confirm New PIN *
            </label>
            <div className="relative">
              <input
                type={showConfirmPin ? 'text' : 'password'}
                inputMode="numeric"
                maxLength={4}
                required
                value={confirmPin}
                onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
                placeholder="••••"
                className="w-full pl-3 pr-10 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-sm font-mono tracking-widest text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPin(!showConfirmPin)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                title={showConfirmPin ? 'Hide PIN' : 'Reveal PIN'}
              >
                {showConfirmPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {loading ? 'Updating PIN...' : 'Save New Master PIN'}
            </button>
          </div>
        </form>
      </div>

      {/* Local Data Encryption (AES-256-GCM) Card */}
      <div className="bg-white dark:bg-slate-900 p-5 sm:p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          Local Data Encryption (AES-256-GCM)
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Protect sensitive biometric facial descriptors and attendance logs in IndexedDB using native Web Crypto API encryption (AES-256-GCM and PBKDF2).
        </p>

        {encSuccess && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{encSuccess}</span>
          </div>
        )}

        {encError && (
          <div className="mb-4 p-3 rounded-lg bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{encError}</span>
          </div>
        )}

        {encStatus && !encStatus.isConfigured && (
          <form onSubmit={handleSetupEncryption} className="space-y-4 max-w-md">
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-300">
              <strong>Warning:</strong> If you lose your encryption passphrase, encrypted data cannot be recovered. There is no backdoor.
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                New Encryption Passphrase (min 6 chars) *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={encryptionPassphrase}
                onChange={(e) => setEncryptionPassphrase(e.target.value)}
                placeholder="Enter passphrase..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Confirm Passphrase *
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={encryptionConfirm}
                onChange={(e) => setEncryptionConfirm(e.target.value)}
                placeholder="Confirm passphrase..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={encLoading}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {encLoading ? 'Configuring Encryption...' : 'Enable Local Encryption'}
            </button>
          </form>
        )}

        {encStatus && encStatus.isConfigured && !encStatus.isUnlocked && (
          <form onSubmit={handleUnlockEncryption} className="space-y-4 max-w-md">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold text-[11px] border border-amber-500/20">
                Encrypted & Locked
              </span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Enter Encryption Passphrase to Unlock *
              </label>
              <input
                type="password"
                required
                value={encryptionPassphrase}
                onChange={(e) => setEncryptionPassphrase(e.target.value)}
                placeholder="Enter passphrase..."
                className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={encLoading}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold shadow-sm transition-all cursor-pointer disabled:opacity-50"
            >
              {encLoading ? 'Unlocking...' : 'Unlock Database'}
            </button>
          </form>
        )}

        {encStatus && encStatus.isConfigured && encStatus.isUnlocked && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px] border border-emerald-500/20 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Encrypted & Unlocked (Key in Memory)
              </span>
              <button
                onClick={handleLockEncryption}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Database</span>
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              Derived AES-256 key is held securely in memory. Locking clears the key immediately.
            </p>
          </div>
        )}
      </div>

      {/* Security Info Card */}
      <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 space-y-2">
        <div className="font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-blue-500" />
          Standalone Storage Architecture
        </div>
        <p>
          All biometric vectors, PIN credentials, and punch ledgers are stored strictly in the client's local IndexedDB sandbox. No data ever leaves this device.
        </p>
      </div>

      {/* Licensing Control Centre Access Card */}
      <div className="bg-gradient-to-r from-blue-950/60 to-purple-950/60 p-5 rounded-xl border border-blue-800/80 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="font-bold text-white text-sm flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            OmniRoster Licensing Control Centre
          </div>
          <p className="text-xs text-slate-300">
            Access enterprise licensing administration, installation tracking, and permanent activation key generation at <code className="text-blue-300 font-mono">/licensing-admin</code>.
          </p>
        </div>
        <button
          onClick={() => {
            window.open('/licensing-admin', '_blank');
          }}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-lg shadow-blue-600/25 cursor-pointer transition-all shrink-0"
        >
          Open /licensing-admin →
        </button>
      </div>
    </div>
  );
};
