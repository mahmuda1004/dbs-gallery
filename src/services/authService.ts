import { API_CONFIG } from './apiConfig';
import { hashPassword, verifyPassword } from '../utils/crypto';
import type { AuthSessionUser, UserRecord } from '../types/models';

/**
 * Akun simulasi awal (bukan data produksi).
 * Password disimpan dalam bentuk hash PBKDF2-SHA256 bersalt (bukan plaintext).
 */
const INITIAL_USERS_SEED: UserRecord[] = [
  {
    id: 1,
    username: 'Mahmuda',
    email: 'mahmuda@telkom.co.id',
    password:
      'pbkdf2_sha256$100000$f8c26e1e11975886e6fe7de4de11bd14$03dc0b295dac36c061bd248c03326774084522641a39a7540ccaa805478d87cd',
  },
];

function readUsers(): UserRecord[] {
  const raw = localStorage.getItem(API_CONFIG.STORAGE_KEYS.USERS);
  if (!raw) {
    localStorage.setItem(
      API_CONFIG.STORAGE_KEYS.USERS,
      JSON.stringify(INITIAL_USERS_SEED)
    );
    return [...INITIAL_USERS_SEED];
  }
  try {
    const parsed = JSON.parse(raw) as UserRecord[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      localStorage.setItem(
        API_CONFIG.STORAGE_KEYS.USERS,
        JSON.stringify(INITIAL_USERS_SEED)
      );
      return [...INITIAL_USERS_SEED];
    }
    return parsed;
  } catch {
    localStorage.setItem(
      API_CONFIG.STORAGE_KEYS.USERS,
      JSON.stringify(INITIAL_USERS_SEED)
    );
    return [...INITIAL_USERS_SEED];
  }
}

function writeUsers(users: UserRecord[]): void {
  localStorage.setItem(API_CONFIG.STORAGE_KEYS.USERS, JSON.stringify(users));
}

function toSessionUser(user: UserRecord): AuthSessionUser {
  return {
    id: user.id,
    username: user.username,
    email: user.email,
  };
}

export function getCurrentSession(): AuthSessionUser | null {
  const raw = localStorage.getItem(API_CONFIG.STORAGE_KEYS.SESSION);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AuthSessionUser;
    if (
      typeof parsed?.id === 'number' &&
      typeof parsed?.username === 'string' &&
      typeof parsed?.email === 'string'
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

function saveSession(user: AuthSessionUser): void {
  localStorage.setItem(API_CONFIG.STORAGE_KEYS.SESSION, JSON.stringify(user));
}

export function logoutUser(): void {
  localStorage.removeItem(API_CONFIG.STORAGE_KEYS.SESSION);
}

export interface ServiceResult<T = void> {
  ok: boolean;
  message?: string;
  data?: T;
}

/**
 * Autentikasi Login (siap dihubungkan ke POST `/api/login.php`)
 */
export async function loginUser(
  email: string,
  password: string
): Promise<ServiceResult<AuthSessionUser>> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) {
    return { ok: false, message: 'Email dan password wajib diisi.' };
  }

  const users = readUsers();
  const matched = users.find(
    (u) => u.email.trim().toLowerCase() === normalizedEmail
  );

  if (!matched) {
    return { ok: false, message: 'Email atau password tidak sesuai.' };
  }

  const valid = await verifyPassword(password, matched.password);
  if (!valid) {
    return { ok: false, message: 'Email atau password tidak sesuai.' };
  }

  const sessionUser = toSessionUser(matched);
  saveSession(sessionUser);
  return { ok: true, data: sessionUser };
}

/**
 * Registrasi Akun Baru (siap dihubungkan ke POST `/api/signup.php`)
 */
export async function registerUser(
  username: string,
  email: string,
  password: string,
  rePassword: string
): Promise<ServiceResult<AuthSessionUser>> {
  const cleanUsername = username.trim();
  const normalizedEmail = email.trim().toLowerCase();

  if (!cleanUsername || !normalizedEmail || !password || !rePassword) {
    return { ok: false, message: 'Seluruh kolom wajib diisi.' };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    return { ok: false, message: 'Format email tidak valid.' };
  }

  if (password.length < 6) {
    return { ok: false, message: 'Password minimal 6 karakter.' };
  }

  if (password !== rePassword) {
    return { ok: false, message: 'Konfirmasi password tidak cocok.' };
  }

  const users = readUsers();
  const exists = users.some(
    (u) => u.email.trim().toLowerCase() === normalizedEmail
  );
  if (exists) {
    return { ok: false, message: 'Email sudah terdaftar.' };
  }

  const hashedPassword = await hashPassword(password);
  const nextId = users.reduce((max, u) => Math.max(max, u.id), 0) + 1;
  const newUser: UserRecord = {
    id: nextId,
    username: cleanUsername,
    email: normalizedEmail,
    password: hashedPassword,
  };

  writeUsers([...users, newUser]);
  return {
    ok: true,
    message: 'Akun berhasil dibuat. Silakan login.',
    data: toSessionUser(newUser),
  };
}

/**
 * Ubah Password Pengguna (siap dihubungkan ke POST `/api/change_password.php`)
 */
export async function changeUserPassword(
  userId: number,
  oldPassword: string,
  newPassword: string,
  confirmNewPassword: string
): Promise<ServiceResult> {
  if (!oldPassword || !newPassword || !confirmNewPassword) {
    return { ok: false, message: 'Seluruh kolom password wajib diisi.' };
  }

  if (newPassword.length < 6) {
    return { ok: false, message: 'Password baru minimal 6 karakter.' };
  }

  if (newPassword !== confirmNewPassword) {
    return { ok: false, message: 'Konfirmasi password baru tidak cocok.' };
  }

  const users = readUsers();
  const index = users.findIndex((u) => u.id === userId);
  if (index === -1) {
    return { ok: false, message: 'Akun pengguna tidak ditemukan.' };
  }

  const isOldValid = await verifyPassword(oldPassword, users[index].password);
  if (!isOldValid) {
    return { ok: false, message: 'Password lama tidak sesuai.' };
  }

  const isSameAsOld = await verifyPassword(newPassword, users[index].password);
  if (isSameAsOld) {
    return {
      ok: false,
      message: 'Password baru harus berbeda dari password lama.',
    };
  }

  const hashedNew = await hashPassword(newPassword);
  const updated = [...users];
  updated[index] = { ...updated[index], password: hashedNew };
  writeUsers(updated);

  return { ok: true, message: 'Password berhasil diperbarui.' };
}
