/**
 * Struktur data mengikuti skema database MySQL `db_file`
 * yang ditemukan pada screenshot phpMyAdmin dan `tb_galery_e868fe27.sql`.
 */

/** Tabel `user` */
export interface UserRecord {
  id: number;
  username: string;
  email: string;
  /** Disimpan dalam format hash PBKDF2-SHA256 bersalt (bukan plaintext) */
  password: string;
}

/** Sesi pengguna aktif tanpa field password */
export interface AuthSessionUser {
  id: number;
  username: string;
  email: string;
}

/**
 * Tabel `tb_galery`
 * Catatan: Kolom `lotitude` dipertahankan sesuai ejaan asli pada dump SQL
 * agar pemetaan backend PHP/MySQL nanti tetap konsisten.
 */
export interface CanvasingReport {
  id: number;
  nama: string;
  tempat: string;
  alamat: string;
  pelanggan: string;
  /** Format YYYY-MM-DD */
  waktu: string;
  /** Nama file asli/tersimpan (mis. 1661238338.png) */
  file: string;
  /** URL gambar untuk preview di frontend (Data URL atau path asset) */
  imageUrl: string;
  /** Field opsional di belakang layar (tidak ditampilkan pada form & tabel) */
  lotitude?: string;
  /** Field opsional di belakang layar (tidak ditampilkan pada form & tabel) */
  longitude?: string;
}

export interface CreateReportInput {
  nama: string;
  waktu: string;
  tempat: string;
  alamat: string;
  pelanggan: string;
  fileName: string;
  imageUrl: string;
  lotitude?: string;
  longitude?: string;
}

export type AppRoute =
  | 'login'
  | 'signup'
  | 'home'
  | 'input-data'
  | 'overview'
  | 'my-account'
  | 'change-password'
  | 'about-us';
