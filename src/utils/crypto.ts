/**
 * Utilitas hashing password menggunakan Web Crypto API (PBKDF2-SHA256 + random salt).
 * Password tidak pernah disimpan dalam bentuk teks biasa (plaintext).
 */

const ITERATIONS = 100_000;
const KEY_LENGTH_BITS = 256;
const SALT_BYTES = 16;
const ALGORITHM_TAG = 'pbkdf2_sha256';

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function hexToBytes(hex: string): Uint8Array {
  const length = hex.length / 2;
  const bytes = new Uint8Array(length);
  for (let i = 0; i < length; i++) {
    bytes[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return bytes;
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a[i] ^ b[i];
  }
  return diff === 0;
}

async function deriveKeyBytes(
  password: string,
  salt: Uint8Array,
  iterations: number
): Promise<Uint8Array> {
  const encoder = new TextEncoder();
  const baseKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );

  const saltBuffer = new Uint8Array(salt).buffer as ArrayBuffer;
  const derivedBits = await crypto.subtle.deriveBits(
    {
      name: 'PBKDF2',
      salt: saltBuffer,
      iterations,
      hash: 'SHA-256',
    },
    baseKey,
    KEY_LENGTH_BITS
  );

  return new Uint8Array(derivedBits);
}

/** Menghasilkan hash password format: `pbkdf2_sha256$<iter>$<saltHex>$<hashHex>` */
export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(SALT_BYTES);
  crypto.getRandomValues(salt);
  const hashBytes = await deriveKeyBytes(password, salt, ITERATIONS);
  return `${ALGORITHM_TAG}$${ITERATIONS}$${bytesToHex(salt)}$${bytesToHex(hashBytes)}`;
}

/** Memverifikasi password teks input terhadap hash tersimpan secara constant-time */
export async function verifyPassword(
  password: string,
  storedHash: string
): Promise<boolean> {
  const parts = storedHash.split('$');
  if (parts.length !== 4 || parts[0] !== ALGORITHM_TAG) {
    return false;
  }
  const iterations = Number(parts[1]);
  if (!Number.isFinite(iterations) || iterations <= 0) {
    return false;
  }
  const salt = hexToBytes(parts[2]);
  const expectedHash = hexToBytes(parts[3]);
  const candidateHash = await deriveKeyBytes(password, salt, iterations);
  return constantTimeEqual(candidateHash, expectedHash);
}
