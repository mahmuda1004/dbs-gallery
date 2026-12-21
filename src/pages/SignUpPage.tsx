import { useState, type FormEvent } from 'react';
import { AuthLayout } from '../components/AuthLayout';
import { registerUser } from '../services/authService';

interface SignUpPageProps {
  onSignUpSuccess: (message: string) => void;
  onGoToLogin: () => void;
}

export function SignUpPage({ onSignUpSuccess, onGoToLogin }: SignUpPageProps) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rePassword, setRePassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const result = await registerUser(username, email, password, rePassword);
      if (!result.ok) {
        setError(result.message || 'Registrasi gagal. Silakan coba lagi.');
        return;
      }
      onSignUpSuccess(result.message || 'Akun berhasil dibuat. Silakan login.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="SIGN UP">
      {error && (
        <div
          className="mb-4 rounded-[4px] border border-[#f44336] bg-red-950/70 px-3 py-2 text-[13px] text-red-200"
          role="alert"
        >
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3.5">
          <label
            htmlFor="signup-username"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Username
          </label>
          <input
            id="signup-username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
            autoComplete="username"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="mb-3.5">
          <label
            htmlFor="signup-email"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Email
          </label>
          <input
            id="signup-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            autoComplete="email"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="mb-3.5">
          <label
            htmlFor="signup-password"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            autoComplete="new-password"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="mb-6">
          <label
            htmlFor="signup-repassword"
            className="block text-[#f44336] text-[14px] font-normal mb-1.5"
          >
            Re Password
          </label>
          <input
            id="signup-repassword"
            type="password"
            value={rePassword}
            onChange={(e) => setRePassword(e.target.value)}
            placeholder="Re_Password"
            autoComplete="new-password"
            required
            className="w-full rounded-[4px] bg-white px-3 py-2 text-[14px] text-[#222222] placeholder:text-[#999999] outline-none focus:ring-2 focus:ring-[#f44336]"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onGoToLogin}
            className="text-[#f44336] text-[13px] hover:underline text-left"
          >
            Already have an account?
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-[4px] bg-[#f44336] hover:bg-[#d32f2f] disabled:opacity-60 text-white text-[13px] font-medium px-5 py-2 transition-colors"
          >
            {submitting ? 'Loading...' : 'Sign Up'}
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}
