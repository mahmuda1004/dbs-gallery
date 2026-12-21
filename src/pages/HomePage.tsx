import { useMemo, useState } from 'react';
import { ImageOff } from 'lucide-react';
import { SidebarLayout } from '../components/SidebarLayout';
import { ReportDetailModal } from '../components/ReportDetailModal';
import { sortReportsByLatest } from '../services/reportService';
import type { AppRoute, CanvasingReport } from '../types/models';

interface HomePageProps {
  reports: CanvasingReport[];
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export function HomePage({ reports, onNavigate, onLogout }: HomePageProps) {
  const [selectedReport, setSelectedReport] = useState<CanvasingReport | null>(
    null
  );

  const sortedReports = useMemo(
    () => sortReportsByLatest(reports),
    [reports]
  );

  return (
    <SidebarLayout
      activeRoute="home"
      pageTitle="Home"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="pt-1">
        <p className="text-[20px] sm:text-[26px] font-normal text-[#333333] leading-snug mb-8">
          Report Canvasing Sales Agent DBS Samarinda
        </p>

        {sortedReports.length === 0 ? (
          <div className="border border-dashed border-[#cccccc] bg-[#fafafa] px-6 py-14 text-center max-w-[680px]">
            <ImageOff className="w-10 h-10 text-[#999999] mx-auto mb-3" />
            <h3 className="text-[17px] font-medium text-[#222222] mb-1">
              Belum ada dokumentasi aktivitas canvasing
            </h3>
            <p className="text-[14px] text-[#666666] mb-5">
              Unggah data dan gambar laporan melalui halaman Input Data agar
              tampil di galeri ini.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('input-data')}
              className="bg-[#f44336] hover:bg-[#d32f2f] text-white text-[14px] font-medium px-5 py-2.5 transition-colors"
            >
              Input Data
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {sortedReports.map((report) => (
              <article
                key={report.id}
                className="border border-[#d9d9d9] bg-white hover:border-[#f44336] transition-colors flex flex-col overflow-hidden group"
              >
                <button
                  type="button"
                  onClick={() => setSelectedReport(report)}
                  className="w-full text-left flex flex-col h-full focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#f44336]"
                  aria-label={`Lihat detail laporan ${report.nama}`}
                >
                  <div className="w-full aspect-[4/3] bg-[#f3f3f3] border-b border-[#e5e5e5] overflow-hidden flex items-center justify-center">
                    {report.imageUrl ? (
                      <img
                        src={report.imageUrl}
                        alt={`Dokumentasi ${report.nama}`}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                      />
                    ) : (
                      <span className="text-[13px] text-[#777777]">
                        Gambar tidak tersedia
                      </span>
                    )}
                  </div>

                  <div className="p-3.5 space-y-1 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14.5px] font-semibold text-[#111111] truncate">
                        {report.nama || '-'}
                      </h3>
                      <span className="text-[12px] text-[#f44336] font-medium whitespace-nowrap shrink-0">
                        {report.waktu || '-'}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#444444] truncate">
                      {report.tempat || '-'}
                    </p>
                    <p className="text-[12.5px] text-[#666666] truncate">
                      Pelanggan: {report.pelanggan || '-'}
                    </p>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>

      <ReportDetailModal
        report={selectedReport}
        onClose={() => setSelectedReport(null)}
      />
    </SidebarLayout>
  );
}
