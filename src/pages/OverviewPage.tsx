import { useMemo, useState } from 'react';
import { Pencil, Search, Trash2 } from 'lucide-react';
import { SidebarLayout } from '../components/SidebarLayout';
import { ConfirmModal } from '../components/ConfirmModal';
import { EditReportModal } from '../components/EditReportModal';
import { ReportDetailModal } from '../components/ReportDetailModal';
import { exportReportsToExcel } from '../utils/exportExcel';
import type { AppRoute, CanvasingReport } from '../types/models';

interface OverviewPageProps {
  reports: CanvasingReport[];
  onUpdateReport: (
    id: number,
    payload: {
      nama: string;
      waktu: string;
      tempat: string;
      alamat: string;
      pelanggan: string;
      fileName?: string;
      imageUrl?: string;
    }
  ) => { ok: boolean; message?: string };
  onDeleteReport: (id: number) => void;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export function OverviewPage({
  reports,
  onUpdateReport,
  onDeleteReport,
  onNavigate,
  onLogout,
}: OverviewPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingReport, setEditingReport] = useState<CanvasingReport | null>(
    null
  );
  const [pendingDelete, setPendingDelete] = useState<CanvasingReport | null>(
    null
  );
  const [detailReport, setDetailReport] = useState<CanvasingReport | null>(
    null
  );

  // Pencarian dinamis case-insensitive berdasarkan Name, Place, atau Date
  const filteredReports = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return reports;

    return reports.filter((item) => {
      const nameMatch = item.nama.toLowerCase().includes(keyword);
      const placeMatch = item.tempat.toLowerCase().includes(keyword);
      const dateMatch = item.waktu.toLowerCase().includes(keyword);
      return nameMatch || placeMatch || dateMatch;
    });
  }, [reports, searchQuery]);

  const handleSaveEdit = (
    id: number,
    payload: {
      nama: string;
      waktu: string;
      tempat: string;
      alamat: string;
      pelanggan: string;
      fileName?: string;
      imageUrl?: string;
    }
  ) => {
    const result = onUpdateReport(id, payload);
    if (result.ok) {
      setEditingReport(null);
    }
    return result;
  };

  const handleConfirmDelete = () => {
    if (pendingDelete) {
      onDeleteReport(pendingDelete.id);
      setPendingDelete(null);
    }
  };

  return (
    <SidebarLayout
      activeRoute="overview"
      pageTitle="Overview"
      onNavigate={onNavigate}
      onLogout={onLogout}
      showFooter
    >
      {/* Baris Export dan Search dinamis */}
      <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex items-center gap-2 text-[14px] text-[#222222]">
          <span>Export :</span>
          <button
            type="button"
            onClick={() => exportReportsToExcel(filteredReports)}
            disabled={filteredReports.length === 0}
            className="classic-excel-btn px-2.5 py-1 text-[13px] disabled:opacity-50"
          >
            Export to Excel
          </button>
        </div>

        <div className="relative w-full sm:w-[290px]">
          <Search
            className="w-4 h-4 text-[#777777] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Name, Place, or Date..."
            aria-label="Search report by Name, Place, or Date"
            className="w-full border border-[#cccccc] bg-white pl-8 pr-3 py-1.5 text-[13.5px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
          />
        </div>
      </div>

      <hr className="border-0 border-t border-[#ececec] mb-5" />

      {/* Tabel Laporan 8 kolom sesuai desain asli */}
      <div className="w-full overflow-x-auto">
        <table className="overview-table w-full min-w-[820px] text-left">
          <thead>
            <tr className="bg-white text-[13.5px] font-medium text-[#111111]">
              <th className="py-2.5 px-2.5 align-top w-[7%]">No</th>
              <th className="py-2.5 px-2.5 align-top w-[12%]">Name</th>
              <th className="py-2.5 px-2.5 align-top w-[11%]">Date</th>
              <th className="py-2.5 px-2.5 align-top w-[15%]">Place</th>
              <th className="py-2.5 px-2.5 align-top w-[12%]">Address</th>
              <th className="py-2.5 px-2.5 align-top w-[11%]">
                Customer&apos;s
                <br />
                Name
              </th>
              <th className="py-2.5 px-2.5 align-top w-[20%]">Image</th>
              <th className="py-2.5 px-2.5 align-top w-[12%]">Action</th>
            </tr>
          </thead>
          <tbody>
            {reports.length === 0 ? (
              <tr className="bg-[#f3f3f3]">
                <td
                  colSpan={8}
                  className="py-10 px-4 text-center text-[14px] text-[#555555]"
                >
                  Belum ada data laporan canvasing.
                </td>
              </tr>
            ) : filteredReports.length === 0 ? (
              <tr className="bg-[#f3f3f3]">
                <td
                  colSpan={8}
                  className="py-10 px-4 text-center text-[14px] text-[#555555]"
                >
                  Data tidak ditemukan untuk kata kunci &ldquo;{searchQuery}
                  &rdquo;.
                </td>
              </tr>
            ) : (
              filteredReports.map((report, index) => (
                <tr
                  key={report.id}
                  className="bg-[#f3f3f3] text-[13.5px] text-[#222222] align-top"
                >
                  <td className="py-3 px-2.5">{index + 1}</td>
                  <td className="py-3 px-2.5 break-words">{report.nama}</td>
                  <td className="py-3 px-2.5 whitespace-nowrap">
                    {report.waktu}
                  </td>
                  <td className="py-3 px-2.5 break-words">{report.tempat}</td>
                  <td className="py-3 px-2.5 break-words">{report.alamat}</td>
                  <td className="py-3 px-2.5 break-words">
                    {report.pelanggan}
                  </td>
                  <td className="py-3 px-2.5">
                    {report.imageUrl ? (
                      <button
                        type="button"
                        onClick={() => setDetailReport(report)}
                        className="block mx-auto focus:outline-none hover:opacity-90"
                        title="Lihat detail gambar"
                      >
                        <img
                          src={report.imageUrl}
                          alt={`Dokumentasi ${report.nama}`}
                          className="w-[120px] max-h-[120px] object-contain mx-auto block"
                        />
                      </button>
                    ) : (
                      <span className="text-[#777777] text-[12px]">-</span>
                    )}
                  </td>
                  <td className="py-3 px-2.5">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingReport(report)}
                        className="classic-excel-btn p-1.5 inline-flex items-center justify-center"
                        aria-label={`Edit laporan ${report.nama}`}
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4 text-[#111111]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingDelete(report)}
                        className="classic-excel-btn p-1.5 inline-flex items-center justify-center"
                        aria-label={`Hapus laporan ${report.nama}`}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-[#111111]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Edit */}
      <EditReportModal
        report={editingReport}
        onSave={handleSaveEdit}
        onCancel={() => setEditingReport(null)}
      />

      {/* Modal Konfirmasi Hapus */}
      <ConfirmModal
        open={pendingDelete !== null}
        title="Hapus Data Laporan"
        message={
          pendingDelete
            ? `Apakah Anda yakin ingin menghapus laporan atas nama "${pendingDelete.nama}" (${pendingDelete.waktu})?`
            : ''
        }
        confirmLabel="Hapus"
        cancelLabel="Batal"
        onConfirm={handleConfirmDelete}
        onCancel={() => setPendingDelete(null)}
      />

      {/* Modal Detail Gambar (komponen reusable yang sama dengan Home) */}
      <ReportDetailModal
        report={detailReport}
        onClose={() => setDetailReport(null)}
      />
    </SidebarLayout>
  );
}
