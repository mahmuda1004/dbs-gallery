import { SidebarLayout } from '../components/SidebarLayout';
import type { AppRoute, AuthSessionUser } from '../types/models';

interface MyAccountPageProps {
  user: AuthSessionUser;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export function MyAccountPage({
  user,
  onNavigate,
  onLogout,
}: MyAccountPageProps) {
  return (
    <SidebarLayout
      activeRoute="my-account"
      pageTitle="My Account"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="mt-2">
        {/* Placeholder avatar abu-abu membulat sesuai screenshot */}
        <div
          className="w-[210px] h-[210px] sm:w-[260px] sm:h-[260px] rounded-[28px] bg-[#e5e5e5] flex items-end justify-center overflow-hidden"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 240 240"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="120" cy="86" r="44" fill="#b7babc" />
            <path
              d="M28 240C34 176 72 146 120 146C168 146 206 176 212 240H28Z"
              fill="#b7babc"
            />
          </svg>
        </div>

        <h3 className="text-[26px] sm:text-[30px] font-normal text-[#111111] mt-4 mb-3">
          Hello, {user.username}
        </h3>

        <div className="flex flex-col items-start space-y-1">
          <button
            type="button"
            onClick={() => onNavigate('change-password')}
            className="text-[14px] text-[#111111] underline hover:text-[#f44336] transition-colors"
          >
            Change Password
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="text-[14px] text-[#111111] underline hover:text-[#f44336] transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </SidebarLayout>
  );
}
