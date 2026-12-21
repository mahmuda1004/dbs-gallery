import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import {
  captureOptionalCoordinates,
  compressImageToDataUrl,
  createReport,
} from '../services/reportService';
import type { AppRoute } from '../types/models';

interface InputDataPageProps {
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
  onReportCreated: () => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function InputDataPage({
  onNavigate,
  onLogout,
  onReportCreated,
}: InputDataPageProps) {
  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [place, setPlace] = useState('');
  const [address, setAddress] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const file = e.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      setPreviewUrl('');
      return;
    }

    if (!file.type.startsWith('image/')) {
      setError('File yang diunggah harus berupa gambar (JPG, PNG, atau WebP).');
      e.target.value = '';
      setSelectedFile(null);
      setPreviewUrl('');
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError('Ukuran gambar maksimal 5 MB.');
      e.target.value = '';
      setSelectedFile(null);
      setPreviewUrl('');
      return;
    }

    setSelectedFile(file);
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
  };

  const resetForm = () => {
    setName('');
    setDate('');
    setPlace('');
    setAddress('');
    setCustomerName('');
    setSelectedFile(null);
    setPreviewUrl('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name.trim() || !date || !place.trim() || !address.trim() || !customerName.trim()) {
      setError('Seluruh kolom laporan wajib diisi.');
      return;
    }

    if (!selectedFile) {
      setError('Silakan pilih gambar dokumentasi terlebih dahulu.');
      return;
    }

    setSubmitting(true);
    try {
      const [imageUrl, coords] = await Promise.all([
        compressImageToDataUrl(selectedFile),
        captureOptionalCoordinates(),
      ]);

      const extension = selectedFile.name.split('.').pop()?.toLowerCase() || 'png';
      const storedFileName = `${Math.floor(Date.now() / 1000)}.${extension}`;

      const result = createReport({
        nama: name,
        waktu: date,
        tempat: place,
        alamat: address,
        pelanggan: customerName,
        fileName: storedFileName,
        imageUrl,
        // Disimpan opsional di belakang layar tanpa ditampilkan pada UI
        lotitude: coords.lotitude,
        longitude: coords.longitude,
      });

      if (!result.ok) {
        setError(result.message || 'Gagal menyimpan laporan.');
        return;
      }

      onReportCreated();
      resetForm();
      setSuccess('Data laporan canvasing berhasil diunggah dan disimpan.');
    } catch {
      setError('Terjadi kesalahan saat memproses gambar. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SidebarLayout
      activeRoute="input-data"
      pageTitle="Input Data"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div>
        {error && (
          <div
            className="mb-5 border border-[#f44336] bg-[#fff5f5] px-4 py-2.5 text-[14px] text-[#c62828]"
            role="alert"
          >
            {error}
          </div>
        )}

        {success && (
          <div
            className="mb-5 border border-emerald-500 bg-emerald-50 px-4 py-2.5 text-[14px] text-emerald-800 flex flex-wrap items-center justify-between gap-2"
            role="status"
          >
            <span>{success}</span>
            <button
              type="button"
              onClick={() => onNavigate('overview')}
              className="underline font-medium hover:text-emerald-950"
            >
              Lihat di Overview
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="input-name"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Name
            </label>
            <input
              id="input-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name of the sender"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="input-date"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Date
            </label>
            <input
              id="input-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="input-place"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Place
            </label>
            <input
              id="input-place"
              type="text"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              placeholder="Place"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="input-address"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Address
            </label>
            <input
              id="input-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Address"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="input-customer"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Customer&apos;s Name:
            </label>
            <input
              id="input-customer"
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Customer's Name"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="input-image"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Image
            </label>
            <div className="w-full border border-[#cccccc] bg-white px-2.5 py-2">
              <input
                ref={fileInputRef}
                id="input-image"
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
                  alt="Preview dokumen yang dipilih"
                  className="max-h-[140px] w-auto object-contain block"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#f44336] hover:bg-[#d32f2f] disabled:opacity-60 text-white text-[14px] font-medium py-3 transition-colors mt-2"
          >
            {submitting ? 'Uploading...' : 'Upload'}
          </button>
        </form>
      </div>
    </SidebarLayout>
  );
}
