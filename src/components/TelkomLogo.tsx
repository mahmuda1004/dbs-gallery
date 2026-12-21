/**
 * Ikon logo ring + pancaran merah bergaya Telkom Indonesia
 * seperti yang tampil di samping teks "DBS" pada sidebar merah asli.
 */
export function TelkomLogo({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Pancaran kelopak merah tua (gaya logo Telkom) */}
      <path
        d="M15 9C15.4 6.5 16.5 4.8 17.6 4.8C18.6 4.8 18.8 6.8 18.1 9.5L15 9Z"
        fill="#cc0000"
      />
      <path
        d="M19.2 10.2C21 7.2 22.8 5.8 23.8 6.5C24.7 7.1 23.9 9.5 22 12.2L19.2 10.2Z"
        fill="#cc0000"
      />
      <path
        d="M22.2 13.4C25.2 11.4 27.6 10.8 28.2 11.9C28.8 13 27.1 14.9 24 16.4L22.2 13.4Z"
        fill="#cc0000"
      />
      <path
        d="M23.5 18C26.9 17.6 29.2 18.2 29.3 19.5C29.4 20.8 26.8 21.8 23.4 21.4L23.5 18Z"
        fill="#cc0000"
      />
      <path
        d="M21.4 22.6C24.3 23.8 26 25.4 25.4 26.5C24.8 27.6 22.4 27.1 19.7 25.2L21.4 22.6Z"
        fill="#cc0000"
      />
      {/* Lingkaran abu-abu/putih khas */}
      <circle cx="13.5" cy="20.5" r="7.2" stroke="#f2f2f2" strokeWidth="3.2" />
      <circle cx="13.5" cy="20.5" r="7.2" stroke="#b0b0b0" strokeWidth="0.9" opacity="0.55" />
    </svg>
  );
}
