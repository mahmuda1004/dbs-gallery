import { SidebarLayout } from '../components/SidebarLayout';
import type { AppRoute } from '../types/models';

interface AboutUsPageProps {
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export function AboutUsPage({ onNavigate, onLogout }: AboutUsPageProps) {
  return (
    <SidebarLayout
      activeRoute="about-us"
      pageTitle="About Us"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="pt-2 max-w-[980px] text-[#222222]">
        <h3 className="text-[15px] font-bold uppercase tracking-[0.01em] mb-4">
          TENTANG TELKOMGROUP
        </h3>

        <p className="text-[14.5px] leading-[1.65] mb-5">
          PT Telkom Indonesia (Persero) Tbk (Telkom) adalah Badan Usaha Milik
          Negara (BUMN) yang bergerak di bidang jasa layanan teknologi informasi
          dan komunikasi (TIK) dan jaringan telekomunikasi di Indonesia.
          Pemegang saham mayoritas Telkom adalah Pemerintah Republik Indonesia
          sebesar 52.09%, sedangkan 47.91% sisanya dikuasai oleh publik. Saham
          Telkom diperdagangkan di Bursa Efek Indonesia (BEI) dengan kode
          &ldquo;TLKM&rdquo; dan New York Stock Exchange (NYSE) dengan kode
          &ldquo;TLK&rdquo;.
        </p>

        <p className="text-[14.5px] leading-[1.65] mb-5">
          Dalam upaya bertransformasi menjadi{' '}
          <em>digital telecommunication company</em>, TelkomGroup
          mengimplementasikan strategi bisnis dan operasional perusahaan yang
          berorientasi kepada pelanggan (<em>customer-oriented</em>).
          Transformasi tersebut akan membuat organisasi TelkomGroup menjadi
          lebih <em>lean</em> (ramping) dan <em>agile</em> (lincah) dalam
          beradaptasi dengan perubahan industri telekomunikasi yang berlangsung
          sangat cepat. Organisasi yang baru juga diharapkan dapat meningkatkan
          efisiensi dan efektivitas dalam menciptakan{' '}
          <em>customer experience</em> yang berkualitas.
        </p>

        <p className="text-[14.5px] leading-[1.65]">
          Website Report Canvasing Sales Agent DBS Samarinda ini dikembangkan
          untuk mendukung pencatatan, dokumentasi gambar, pengelolaan laporan
          aktivitas canvasing, serta rekapitulasi data ke dalam format Excel di
          lingkungan Telkom STO Dahlia Samarinda.
        </p>
      </div>
    </SidebarLayout>
  );
}
