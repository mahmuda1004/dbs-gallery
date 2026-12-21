import * as XLSX from 'xlsx';
import type { CanvasingReport } from '../types/models';

/**
 * Mengekspor daftar laporan Canvasing ke file Excel (.xlsx)
 * dengan struktur kolom sesuai tabel Overview (tanpa menampilkan kolom lat/lng).
 */
export function exportReportsToExcel(reports: CanvasingReport[]): void {
  const rows = reports.map((item, index) => ({
    No: index + 1,
    Name: item.nama,
    Date: item.waktu,
    Place: item.tempat,
    Address: item.alamat,
    "Customer's Name": item.pelanggan,
    Image: item.file,
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows, {
    header: ['No', 'Name', 'Date', 'Place', 'Address', "Customer's Name", 'Image'],
  });

  worksheet['!cols'] = [
    { wch: 6 },
    { wch: 22 },
    { wch: 14 },
    { wch: 36 },
    { wch: 24 },
    { wch: 22 },
    { wch: 22 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Canvasing');

  const today = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(workbook, `Report_Canvasing_DBS_Samarinda_${today}.xlsx`);
}
