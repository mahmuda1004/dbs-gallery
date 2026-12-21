import type { ReactNode } from 'react';

interface AuthLayoutProps {
  title: string;
  children: ReactNode;
}

/**
 * Layout halaman autentikasi (Login & Sign Up):
 * - Foto latar full-screen gedung Telkom STO Dahlia Samarinda (tanpa kotak abu-abu terpisah)
 * - Satu container tunggal hitam transparan 55% yang pas membungkus tinggi & lebar form
 */
export function AuthLayout({ title, children }: AuthLayoutProps) {
  return (
    <div className="auth-backdrop min-h-screen w-full flex items-center justify-center p-4">
      <div className="w-full max-w-[390px] h-fit rounded-[10px] border border-[#f44336] bg-[rgba(0,0,0,0.55)] backdrop-blur-[2px] px-6 py-6 sm:px-8 sm:py-7 shadow-[0_8px_28px_rgba(0,0,0,0.45)]">
        <h1 className="text-center text-[#f44336] text-[22px] font-bold tracking-[0.04em] mb-5">
          {title}
        </h1>
        {children}
      </div>
    </div>
  );
}
