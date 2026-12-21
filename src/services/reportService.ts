import { API_CONFIG } from './apiConfig';
import type { CanvasingReport, CreateReportInput } from '../types/models';

/**
 * Data simulasi awal yang diambil dari `tb_galery_e868fe27.sql` dan screenshot Overview.
 * Hanya untuk simulasi tampilan awal — bukan data produksi.
 * Field `lotitude` & `longitude` dipertahankan opsional di belakang layar
 * sesuai struktur asli database `db_file.tb_galery`.
 */
const INITIAL_REPORTS_SEED: CanvasingReport[] = [
  {
    id: 116,
    nama: 'Mahmuda',
    tempat: 'Sales Agent Activity DBS Witel Samarinda 12 Juli 2022',
    alamat: '',
    pelanggan: '',
    waktu: '2022-07-24',
    file: '1658660878.png',
    imageUrl: '/assets/poster-agen-var.png',
    lotitude: '',
    longitude: '',
  },
  {
    id: 118,
    nama: 'mahmuda',
    tempat: 'informatika',
    alamat: 'gunung kelua',
    pelanggan: 'arif',
    waktu: '2022-08-23',
    file: '1661238338.png',
    imageUrl: '/assets/poster-agen-var.png',
    lotitude: '-0.4676526118536405',
    longitude: '117.1572074941625',
  },
  {
    id: 119,
    nama: 'Rizky Saputra',
    tempat: 'Samarinda',
    alamat: 'Samarinda Kota',
    pelanggan: 'PT. ABC',
    waktu: '2022-10-28',
    file: 'poster-agen-var.png',
    imageUrl: '/assets/poster-agen-var.png',
    lotitude: '',
    longitude: '',
  },
];

function readReports(): CanvasingReport[] {
  const raw = localStorage.getItem(API_CONFIG.STORAGE_KEYS.REPORTS);
  if (!raw) {
    localStorage.setItem(
      API_CONFIG.STORAGE_KEYS.REPORTS,
      JSON.stringify(INITIAL_REPORTS_SEED)
    );
    return [...INITIAL_REPORTS_SEED];
  }
  try {
    const parsed = JSON.parse(raw) as CanvasingReport[];
    if (!Array.isArray(parsed)) {
      localStorage.setItem(
        API_CONFIG.STORAGE_KEYS.REPORTS,
        JSON.stringify(INITIAL_REPORTS_SEED)
      );
      return [...INITIAL_REPORTS_SEED];
    }
    return parsed;
  } catch {
    localStorage.setItem(
      API_CONFIG.STORAGE_KEYS.REPORTS,
      JSON.stringify(INITIAL_REPORTS_SEED)
    );
    return [...INITIAL_REPORTS_SEED];
  }
}

function writeReports(reports: CanvasingReport[]): void {
  localStorage.setItem(
    API_CONFIG.STORAGE_KEYS.REPORTS,
    JSON.stringify(reports)
  );
}

/**
 * Mengambil seluruh data `tb_galery`
 * (siap dihubungkan ke GET `/api/reports.php`)
 */
export function getAllReports(): CanvasingReport[] {
  return readReports();
}

/**
 * Menambah laporan baru ke `tb_galery`
 * (siap dihubungkan ke POST `/api/reports.php` multipart/form-data)
 */
export function createReport(input: CreateReportInput): {
  ok: boolean;
  message?: string;
  data?: CanvasingReport;
} {
  const reports = readReports();
  const nextId = reports.reduce((max, item) => Math.max(max, item.id), 118) + 1;

  const newRecord: CanvasingReport = {
    id: nextId,
    nama: input.nama.trim(),
    waktu: input.waktu,
    tempat: input.tempat.trim(),
    alamat: input.alamat.trim(),
    pelanggan: input.pelanggan.trim(),
    file: input.fileName,
    imageUrl: input.imageUrl,
    lotitude: input.lotitude ?? '',
    longitude: input.longitude ?? '',
  };

  try {
    writeReports([...reports, newRecord]);
    return { ok: true, data: newRecord };
  } catch {
    return {
      ok: false,
      message:
        'Penyimpanan browser penuh. Gunakan gambar dengan ukuran lebih kecil.',
    };
  }
}

/**
 * Memperbarui laporan yang sudah ada pada `tb_galery` berdasarkan ID
 * (siap dihubungkan ke PUT/POST `/api/reports.php?id=...`).
 * Mempertahankan gambar lama dan koordinat opsional jika tidak diganti.
 */
export function updateReport(
  id: number,
  input: {
    nama: string;
    waktu: string;
    tempat: string;
    alamat: string;
    pelanggan: string;
    fileName?: string;
    imageUrl?: string;
  }
): {
  ok: boolean;
  message?: string;
  data?: CanvasingReport;
} {
  const reports = readReports();
  const index = reports.findIndex((item) => item.id === id);
  if (index === -1) {
    return { ok: false, message: 'Data laporan tidak ditemukan.' };
  }

  const existing = reports[index];
  const updatedRecord: CanvasingReport = {
    ...existing,
    nama: input.nama.trim(),
    waktu: input.waktu,
    tempat: input.tempat.trim(),
    alamat: input.alamat.trim(),
    pelanggan: input.pelanggan.trim(),
    file: input.fileName ?? existing.file,
    imageUrl: input.imageUrl ?? existing.imageUrl,
  };

  const nextReports = [...reports];
  nextReports[index] = updatedRecord;

  try {
    writeReports(nextReports);
    return { ok: true, data: updatedRecord };
  } catch {
    return {
      ok: false,
      message:
        'Penyimpanan browser penuh. Gunakan gambar dengan ukuran lebih kecil.',
    };
  }
}

/**
 * Menghapus laporan dari `tb_galery` berdasarkan ID
 * (siap dihubungkan ke DELETE `/api/reports.php?id=...`)
 */
export function deleteReport(id: number): boolean {
  const reports = readReports();
  const filtered = reports.filter((item) => item.id !== id);
  if (filtered.length === reports.length) return false;
  writeReports(filtered);
  return true;
}

/**
 * Mengurutkan laporan berdasarkan tanggal terbaru (descending), lalu ID terbaru.
 */
export function sortReportsByLatest(
  reports: CanvasingReport[]
): CanvasingReport[] {
  return [...reports].sort((a, b) => {
    const dateCompare = (b.waktu || '').localeCompare(a.waktu || '');
    if (dateCompare !== 0) return dateCompare;
    return b.id - a.id;
  });
}

/**
 * Mengonversi file gambar upload menjadi Data URL terkompresi agar aman
 * disimpan di penyimpanan lokal sambil tetap menjaga ketajaman thumbnail.
 */
export function compressImageToDataUrl(
  file: File,
  maxWidth = 640
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Data gambar kosong.'));
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(result);
      img.onload = () => {
        if (img.width <= maxWidth) {
          resolve(result);
          return;
        }
        const scale = maxWidth / img.width;
        const canvas = document.createElement('canvas');
        canvas.width = maxWidth;
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Mengambil koordinat GPS opsional di belakang layar (jika izin diberikan).
 * Jika ditolak/tidak tersedia, mengembalikan string kosong tanpa mengganggu user.
 */
export function captureOptionalCoordinates(): Promise<{
  lotitude: string;
  longitude: string;
}> {
  return new Promise((resolve) => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      resolve({ lotitude: '', longitude: '' });
      return;
    }

    const timer = window.setTimeout(() => {
      resolve({ lotitude: '', longitude: '' });
    }, 1500);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        window.clearTimeout(timer);
        resolve({
          lotitude: String(pos.coords.latitude),
          longitude: String(pos.coords.longitude),
        });
      },
      () => {
        window.clearTimeout(timer);
        resolve({ lotitude: '', longitude: '' });
      },
      { timeout: 1400, maximumAge: 60000 }
    );
  });
}
