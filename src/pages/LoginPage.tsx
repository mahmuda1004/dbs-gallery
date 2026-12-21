import { useState, type FormEvent } from 'react';
import { AuthLayout } from '../components/AuthLayout';
import { loginUser } from '../services/authService';
import type { AuthSessionUser } from '../types/models';

interface LoginPageProps {
  onLoginSuccess: (user: AuthSessionUser) => void;
  onGoToSignUp: () => void;
  notice?: string;
}

export function LoginPage({
  onLoginSuccess,
  onGoToSignUp,
  notice,
}: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const result = await loginUser(email, password);
      if (!result.ok || !result.data) {
        setError(result.message || 'Gagal login. Silakan coba lagi.');
        return;
      }
      onLoginSuccess(result.data);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="LOGIN">
      {notice && !error && (
        <div
          className="mb-4 rounded-[4px] border border-emerald-500/60 bg-emerald-950/60 px-3 py-2 text-[13px] text-emerald-200"
          role="status"
        >
          {notice}
        </div>
      )}

      {error && (
        <div
          className="mb-4 rounded-[4px] border border-[#f44336] bg-red-950/70 px-3 py-2 text-[13px] text-red-200"
          role="alert"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-4">
          <label
            htmlFor="login-email"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Email
          </label>
          <input
            id="login-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="login-password"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Password
          </label>
          <input
            id="login-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="current-password"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onGoToSignUp}
            className="text-[#f44336] text-[13px] hover:underline text-left"
          >
            Create an account
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-[4px] bg-[#f44336] hover:bg-[#d32f2f] disabled:opacity-60 text-white text-[13px] font-medium px-5 py-2 transition-colors"
          >
            {submitting ? 'Loading...' : 'Login'}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
