/**
 * Konfigurasi integrasi backend.
 * Saat ini aplikasi berjalan dalam mode simulasi frontend (`localStorage`).
 * Untuk menghubungkan ke PHP & MySQL, ubah `API_MODE` ke `'php'` dan arahkan
 * `API_BASE_URL` ke folder endpoint backend PHP Anda (mis. `http://localhost/dbs-samarinda/api`).
 */
export const API_CONFIG = {
  API_MODE: 'local' as 'local' | 'php',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api',
  STORAGE_KEYS: {
    USERS: 'dbs_samarinda_users_v1',
    SESSION: 'dbs_samarinda_session_v1',
    REPORTS: 'dbs_samarinda_tb_galery_v1',
  },
} as const;
