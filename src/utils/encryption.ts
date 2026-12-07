/**
 * OmniRoster OS - Local Data Encryption Utility (Web Crypto API)
 * Implements AES-256-GCM encryption, PBKDF2 key derivation with HMAC-SHA-256,
 * 16-byte random salt, and 12-byte random IVs.
 */

let activeEncryptionKey: CryptoKey | null = null;
let encryptionSalt: Uint8Array | null = null;

export function setActiveEncryptionKey(key: CryptoKey | null) {
  activeEncryptionKey = key;
}

export function getActiveEncryptionKey(): CryptoKey | null {
  return activeEncryptionKey;
}

export function setStoredSalt(salt: Uint8Array | null) {
  encryptionSalt = salt;
}

export function getStoredSalt(): Uint8Array | null {
  return encryptionSalt;
}

export function isEncryptionUnlocked(): boolean {
  return activeEncryptionKey !== null;
}

export function lockEncryption() {
  activeEncryptionKey = null;
}

/**
 * Generate a cryptographically random salt (16 bytes)
 */
export function generateSalt(): Uint8Array {
  return window.crypto.getRandomValues(new Uint8Array(16));
}

/**
 * Generate a cryptographically random IV (12 bytes for AES-GCM)
 */
export function generateIV(): Uint8Array {
  return window.crypto.getRandomValues(new Uint8Array(12));
}

/**
 * Derive a 256-bit AES-GCM CryptoKey from a passphrase and salt using PBKDF2 (100,000 iterations)
 */
export async function deriveEncryptionKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );

  const saltBuffer = salt.buffer.slice(salt.byteOffset, salt.byteOffset + salt.byteLength) as ArrayBuffer;

  return await window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: saltBuffer,
      iterations: 100000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false, // non-extractable key in memory
    ['encrypt', 'decrypt']
  );
}

export interface EncryptedPayload {
  v: number; // version
  iv: string; // base64 encoded 12-byte IV
  ciphertext: string; // base64 encoded ciphertext
}

/**
 * Encrypt any JSON-serializable object or data using AES-256-GCM
 */
export async function encryptData(data: any, key: CryptoKey): Promise<EncryptedPayload> {
  const iv = generateIV();
  const enc = new TextEncoder();
  const plaintextBytes = enc.encode(JSON.stringify(data));

  const ivBuffer = iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer;

  const ciphertextBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: ivBuffer },
    key,
    plaintextBytes
  );

  return {
    v: 1,
    iv: btoa(String.fromCharCode(...Array.from(iv))),
    ciphertext: btoa(String.fromCharCode(...Array.from(new Uint8Array(ciphertextBuffer)))),
  };
}

/**
 * Decrypt an EncryptedPayload back to its original object/data using AES-256-GCM
 */
export async function decryptData(payload: EncryptedPayload, key: CryptoKey): Promise<any> {
  if (!payload || !payload.iv || !payload.ciphertext) {
    throw new Error('Invalid encrypted payload structure');
  }

  const iv = Uint8Array.from(atob(payload.iv), (c) => c.charCodeAt(0));
  const ciphertextBytes = Uint8Array.from(atob(payload.ciphertext), (c) => c.charCodeAt(0));

  const ivBuffer = iv.buffer.slice(iv.byteOffset, iv.byteOffset + iv.byteLength) as ArrayBuffer;
  const cipherBuffer = ciphertextBytes.buffer.slice(ciphertextBytes.byteOffset, ciphertextBytes.byteOffset + ciphertextBytes.byteLength) as ArrayBuffer;

  const decryptedBuffer = await window.crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: ivBuffer },
    key,
    cipherBuffer
  );

  const dec = new TextDecoder();
  const jsonStr = dec.decode(decryptedBuffer);
  return JSON.parse(jsonStr);
}
