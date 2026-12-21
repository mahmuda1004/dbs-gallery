import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { CanvasingReport } from '../types/models';

interface ReportDetailModalProps {
  report: CanvasingReport | null;
  onClose: () => void;
}

/**
 * Modal / lightbox detail laporan yang digunakan ulang pada
 * halaman Home (galeri) dan Overview (preview gambar).
 */
export function ReportDetailModal({ report, onClose }: ReportDetailModalProps) {
  useEffect(() => {
    if (!report) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [report, onClose]);

  if (!report) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-detail-title"
    >
      <div
        className="w-full max-w-[780px] max-h-[92vh] bg-white border border-[#cccccc] shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header modal */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e5e5e5] bg-[#f8f8f8]">
          <h3
            id="report-detail-title"
            className="text-[17px] font-semibold text-[#111111]"
          >
            Detail Aktivitas Canvasing
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-[#444444] hover:text-[#f44336] transition-colors"
            aria-label="Tutup detail"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Konten gambar & informasi lengkap */}
        <div className="overflow-y-auto p-5">
          <div className="w-full bg-[#f3f3f3] border border-[#e0e0e0] flex items-center justify-center p-2 mb-5">
            {report.imageUrl ? (
              <img
                src={report.imageUrl}
                alt={`Dokumentasi ${report.nama}`}
                className="max-w-full max-h-[50vh] object-contain block"
              />
            ) : (
              <div className="py-16 text-[14px] text-[#777777]">
                Gambar tidak tersedia
              </div>
            )}
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-[14px]">
            <div className="border-b border-[#eeeeee] pb-2">
              <dt className="text-[12px] font-medium text-[#666666] uppercase tracking-wide">
                Name
              </dt>
              <dd className="text-[#111111] font-medium mt-0.5 break-words">
                {report.nama || '-'}
              </dd>
            </div>

            <div className="border-b border-[#eeeeee] pb-2">
              <dt className="text-[12px] font-medium text-[#666666] uppercase tracking-wide">
                Date
              </dt>
              <dd className="text-[#111111] mt-0.5">{report.waktu || '-'}</dd>
            </div>

            <div className="border-b border-[#eeeeee] pb-2">
              <dt className="text-[12px] font-medium text-[#666666] uppercase tracking-wide">
                Place
              </dt>
              <dd className="text-[#111111] mt-0.5 break-words">
                {report.tempat || '-'}
              </dd>
            </div>

            <div className="border-b border-[#eeeeee] pb-2">
              <dt className="text-[12px] font-medium text-[#666666] uppercase tracking-wide">
                Address
              </dt>
              <dd className="text-[#111111] mt-0.5 break-words">
                {report.alamat || '-'}
              </dd>
            </div>

            <div className="border-b border-[#eeeeee] pb-2 sm:col-span-2">
              <dt className="text-[12px] font-medium text-[#666666] uppercase tracking-wide">
                Customer&apos;s Name
              </dt>
              <dd className="text-[#111111] mt-0.5 break-words">
                {report.pelanggan || '-'}
              </dd>
            </div>
          </dl>
        </div>

        {/* Footer tombol tutup */}
        <div className="px-5 py-3 border-t border-[#e5e5e5] bg-[#f8f8f8] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="bg-[#f44336] hover:bg-[#d32f2f] text-white text-[13.5px] font-medium px-5 py-2 transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
