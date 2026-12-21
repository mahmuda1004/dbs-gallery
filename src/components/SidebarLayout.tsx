import { useState, type ReactNode } from 'react';
import { Menu, X } from 'lucide-react';
import { TelkomLogo } from './TelkomLogo';
import type { AppRoute } from '../types/models';

interface SidebarLayoutProps {
  activeRoute: AppRoute;
  pageTitle: string;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
  showFooter?: boolean;
  children: ReactNode;
}

const NAV_ITEMS: { label: string; route: AppRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Input Data', route: 'input-data' },
  { label: 'Overview', route: 'overview' },
  { label: 'My Account', route: 'my-account' },
  { label: 'About Us', route: 'about-us' },
];

/**
 * Shell layout dua kolom khas W3.CSS untuk DBS - SAMARINDA:
 * - Sidebar kiri merah solid (`#f44336`) dengan logo & 6 menu vertikal
 * - Area konten putih dengan judul besar `DBS - SAMARINDA`, subjudul merah,
 *   dan garis pendek merah membulat.
 * - Responsif: sidebar menjadi drawer di layar mobile/tablet.
 */
export function SidebarLayout({
  activeRoute,
  pageTitle,
  onNavigate,
  onLogout,
  showFooter = false,
  children,
}: SidebarLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (route: AppRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  const handleLogoutClick = () => {
    setMobileMenuOpen(false);
    onLogout();
  };

  const renderMenuContent = () => (
    <div className="flex flex-col h-full">
      {/* Brand header */}
      <div className="pt-14 pb-12 px-6 sm:px-7">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-left focus:outline-none group"
        >
          <div className="flex items-center gap-2">
            <TelkomLogo className="w-[26px] h-[26px] shrink-0" />
            <span className="text-white text-[22px] font-semibold tracking-[0.01em] leading-tight">
              DBS
            </span>
          </div>
          <div className="text-white text-[22px] font-semibold tracking-[0.01em] leading-tight mt-0.5">
            SAMARINDA
          </div>
        </button>
      </div>

      {/* Navigation items */}
      <nav className="flex flex-col px-3 sm:px-4 space-y-0.5" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive =
            activeRoute === item.route ||
            (item.route === 'my-account' && activeRoute === 'change-password');
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => handleNavClick(item.route)}
              className={`w-full text-left px-3 py-2 text-[15.5px] font-semibold transition-colors ${
                isActive
                  ? 'bg-white/15 text-white'
                  : 'text-white hover:bg-white hover:text-[#f44336]'
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <button
          type="button"
          onClick={handleLogoutClick}
          className="w-full text-left px-3 py-2 text-[15.5px] font-semibold text-white hover:bg-white hover:text-[#f44336] transition-colors"
        >
          Logout
        </button>
      </nav>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row">
      {/* Desktop fixed red sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 w-[235px] xl:w-[265px] bg-[#f44336] z-30 overflow-y-auto">
        {renderMenuContent()}
      </aside>

      {/* Mobile top bar */}
      <header className="lg:hidden sticky top-0 z-30 h-16 bg-[#f44336] text-white flex items-center px-4 gap-3 shadow-sm">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="p-2 -ml-1 hover:bg-white/15 transition-colors rounded"
          aria-label="Open navigation menu"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
          <TelkomLogo className="w-6 h-6" />
          <span className="font-semibold text-[18px] tracking-[0.01em]">
            DBS SAMARINDA
          </span>
        </div>
      </header>

      {/* Mobile overlay drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-[250px] max-w-[80vw] bg-[#f44336] h-full shadow-xl z-10 overflow-y-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-end px-4 pt-4 text-white hover:opacity-80"
              aria-label="Close navigation menu"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="-mt-8">{renderMenuContent()}</div>
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex-1 lg:ml-[235px] xl:ml-[265px] min-h-screen flex flex-col bg-white">
        <main className="flex-1 w-full px-5 sm:px-9 md:px-12 lg:px-14 pt-8 sm:pt-12 lg:pt-[76px] pb-14">
          <header className="mb-8">
            <h1 className="text-[34px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.15] text-[#111111] tracking-[-0.01em]">
              DBS - SAMARINDA
            </h1>
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-medium text-[#f44336] leading-[1.2] mt-1">
              {pageTitle}
            </h2>
            <div className="w-[50px] h-[7px] bg-[#ff0000] rounded-full mt-4" />
          </header>

          {children}
        </main>

        {showFooter && (
          <footer className="bg-[#f1f1f1] py-7 px-6 sm:px-10 text-right text-[13px] text-[#333333] mt-auto">
            © 2022 DBS - SAMARINDA
          </footer>
        )}
      </div>
    </div>
  );
}
