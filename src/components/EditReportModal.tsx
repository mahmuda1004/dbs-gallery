import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import { X } from 'lucide-react';
import { compressImageToDataUrl } from '../services/reportService';
import type { CanvasingReport } from '../types/models';

interface EditReportModalProps {
  report: CanvasingReport | null;
  onSave: (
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
  onCancel: () => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

/**
 * Modal Edit Data Laporan untuk halaman Overview.
 * Mempertahankan gambar lama jika pengguna tidak memilih gambar baru.
 */
export function EditReportModal({
  report,
  onSave,
  onCancel,
}: EditReportModalProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [place, setPlace] = useState('');
  const [address, setAddress] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [newFile, setNewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!report) return;
    setName(report.nama);
    setDate(report.waktu);
    setPlace(report.tempat);
    setAddress(report.alamat);
    setCustomerName(report.pelanggan);
    setNewFile(null);
    setPreviewUrl(report.imageUrl);
    setError('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [report]);

  useEffect(() => {
    if (!report) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [report, onCancel]);

  if (!report) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) {
      setNewFile(null);
      setPreviewUrl(report.imageUrl);
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('File yang diunggah harus berupa gambar (JPG, PNG, atau WebP).');
      e.target.value = '';
      setNewFile(null);
      setPreviewUrl(report.imageUrl);
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError('Ukuran gambar maksimal 5 MB.');
      e.target.value = '';
      setNewFile(null);
      setPreviewUrl(report.imageUrl);
      return;
    }

    setNewFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (
      !name.trim() ||
      !date ||
      !place.trim() ||
      !address.trim() ||
      !customerName.trim()
    ) {
      setError('Seluruh kolom laporan wajib diisi.');
      return;
    }

    setSubmitting(true);
    try {
      let updatedFileName: string | undefined;
      let updatedImageUrl: string | undefined;

      if (newFile) {
        updatedImageUrl = await compressImageToDataUrl(newFile);
        const extension = newFile.name.split('.').pop()?.toLowerCase() || 'png';
        updatedFileName = `${Math.floor(Date.now() / 1000)}.${extension}`;
      }

      const result = onSave(report.id, {
        nama: name,
        waktu: date,
        tempat: place,
        alamat: address,
        pelanggan: customerName,
        fileName: updatedFileName,
        imageUrl: updatedImageUrl,
      });

      if (!result.ok) {
        setError(result.message || 'Gagal memperbarui data laporan.');
      }
    } catch {
      setError('Terjadi kesalahan saat memproses gambar baru.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-report-title"
    >
      <div
        className="w-full max-w-[600px] max-h-[92vh] bg-white border border-[#cccccc] shadow-xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#e5e5e5] bg-[#f8f8f8]">
          <h3
            id="edit-report-title"
            className="text-[17px] font-semibold text-[#111111]"
          >
            Edit Data Laporan
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="p-1 text-[#444444] hover:text-[#f44336] transition-colors"
            aria-label="Tutup form edit"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="overflow-y-auto p-5 space-y-3.5"
          noValidate
        >
          {error && (
            <div
              className="border border-[#f44336] bg-[#fff5f5] px-3.5 py-2 text-[13.5px] text-[#c62828]"
              role="alert"
            >
              {error}
            </div>
          )}

          <div>
            <label
              htmlFor="edit-name"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Name
            </label>
            <input
              id="edit-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name of the sender"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-date"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Date
            </label>
            <input
              id="edit-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-place"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Place
            </label>
            <input
              id="edit-place"
              type="text"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="Place"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-address"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Address
            </label>
            <input
              id="edit-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Address"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-customer"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Customer&apos;s Name:
            </label>
            <input
              id="edit-customer"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer's Name"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="edit-image"
              className="block text-[13.5px] text-[#222222] mb-1"
            >
              Image{' '}
              <span className="text-[12px] text-[#666666]">
                (kosongkan jika tidak ingin mengganti gambar)
              </span>
            </label>
            <div className="w-full border border-[#cccccc] bg-white px-2.5 py-1.5">
              <input
                ref={fileInputRef}
                id="edit-image"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full text-[13px] text-[#222222] file:mr-3 file:border file:border-[#767676] file:bg-[#efefef] file:px-2.5 file:py-0.5 file:text-[13px] file:text-[#111111] hover:file:bg-[#e5e5e5]"
              />
            </div>

            {previewUrl && (
              <div className="mt-2 inline-block border border-[#cccccc] p-1 bg-white">
                <img
                  src={previewUrl}
                  alt="Preview gambar laporan"
                  className="max-h-[120px] w-auto object-contain block"
                />
              </div>
            )}
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-[#eeeeee]">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 text-[14px] border border-[#cccccc] bg-[#f1f1f1] hover:bg-[#e5e5e5] text-[#222222]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2 text-[14px] bg-[#f44336] hover:bg-[#d32f2f] disabled:opacity-60 text-white font-medium transition-colors"
            >
              {submitting ? 'Updating...' : 'Update'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
