import { useState, type FormEvent } from 'react';
import { SidebarLayout } from '../components/SidebarLayout';
import { changeUserPassword } from '../services/authService';
import type { AppRoute, AuthSessionUser } from '../types/models';

interface ChangePasswordPageProps {
  user: AuthSessionUser;
  onNavigate: (route: AppRoute) => void;
  onLogout: () => void;
}

export function ChangePasswordPage({
  user,
  onNavigate,
  onLogout,
}: ChangePasswordPageProps) {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const result = await changeUserPassword(
        user.id,
        oldPassword,
        newPassword,
        confirmNewPassword
      );
      if (!result.ok) {
        setError(result.message || 'Gagal memperbarui password.');
        return;
      }
      setSuccess(result.message || 'Password berhasil diperbarui.');
      setOldPassword('');
      setNewPassword('');
      setConfirmNewPassword('');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SidebarLayout
      activeRoute="change-password"
      pageTitle="Change Password"
      onNavigate={onNavigate}
      onLogout={onLogout}
    >
      <div className="max-w-none">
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
            className="mb-5 border border-emerald-500 bg-emerald-50 px-4 py-2.5 text-[14px] text-emerald-800"
            role="status"
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor="old-password"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Old Password
            </label>
            <input
              id="old-password"
              type="password"
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Old Password"
              autoComplete="current-password"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="new-password"
              className="block text-[14px] text-[#222222] mb-1"
            >
              New Password
            </label>
            <input
              id="new-password"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="New Password"
              autoComplete="new-password"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <div>
            <label
              htmlFor="confirm-new-password"
              className="block text-[14px] text-[#222222] mb-1"
            >
              Confirm New Password
            </label>
            <input
              id="confirm-new-password"
              type="password"
              value={confirmNewPassword}
              onChange={(e) => setConfirmNewPassword(e.target.value)}
              placeholder="Confirm New Password"
              autoComplete="new-password"
              required
              className="w-full border border-[#cccccc] bg-white px-3 py-2.5 text-[14px] text-[#222222] placeholder:text-[#888888] outline-none focus:border-[#f44336]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#f44336] hover:bg-[#d32f2f] disabled:opacity-60 text-white text-[14px] font-medium py-3 tracking-[0.02em] transition-colors mt-2"
          >
            {submitting ? 'PROCESSING...' : 'CHANGE'}
          </button>
        </form>
      </div>
    </SidebarLayout>
  );
}
