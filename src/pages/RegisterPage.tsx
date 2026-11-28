import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { CheckCircle2, Play } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { useAuth } from '../hooks/useAuth';

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1400&q=80';

export const RegisterPage: React.FC = () => {
  const { isAuthenticated, register } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [confirmationSent, setConfirmationSent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const res = await register({ fullName, email, password });
    setLoading(false);
    if (!res.success) {
      setError(res.error || 'Could not create account.');
      return;
    }
    if (res.needsEmailConfirmation) {
      setConfirmationSent(true);
      return;
    }
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#0C1018]">
      {/* Left Split Photo */}
      <div className="relative hidden md:flex flex-col justify-end p-10 lg:p-12 overflow-hidden bg-[#0C1018]">
        <img
          src={AUTH_IMAGE}
          alt="Athlete gripping a loaded barbell"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C1018] via-[#0C1018]/45 to-black/30" />

        <div className="relative z-10 max-w-md">
          <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF8A24]">
            FITTRACK
          </p>
          <h1 className="font-editorial font-black uppercase text-4xl xl:text-5xl text-white mt-3">
            THE BODY ACHIEVES
            <br />
            WHAT THE <span className="text-[#EF2929]">MIND</span>
            <br />
            <span className="text-[#FF8A24]">BELIEVES.</span>
          </h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5AEC0] mt-4">
            TRAIN SMARTER. MOVE STRONGER.
          </p>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="bg-[#101522] flex flex-col justify-between p-6 sm:p-10">
        <div>
          <Logo to="/" />
        </div>

        <div className="w-full max-w-[390px] mx-auto my-8">
          <div className="bg-[#121726] border border-[#252B3B] rounded-[6px] p-7 shadow-2xl">
            {confirmationSent ? (
              <div className="text-center py-3 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h2 className="font-display font-bold text-xl text-white">
                  Confirm your email
                </h2>
                <p className="text-xs text-[#A5AEC0] leading-relaxed">
                  We&apos;ve sent a verification link to{' '}
                  <span className="text-white font-medium">{email}</span>. Click
                  the link in your inbox, then sign in.
                </p>
                <Link to="/login" className="btn-fire w-full py-2.5 mt-2">
                  GO TO SIGN IN
                </Link>
              </div>
            ) : (
              <>
                <h2 className="font-display font-bold text-xl text-white text-center">
                  Create your account
                </h2>
                <p className="text-xs text-[#A5AEC0] text-center mt-1">
                  Start planning workouts and tracking real progress.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Alex Athlete"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Confirm password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter your password"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  {error && (
                    <p className="text-xs font-mono text-[#EF2929] bg-[#EF2929]/10 border border-[#EF2929]/30 px-3 py-2 rounded-[4px]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-fire w-full py-2.5 mt-2 disabled:opacity-60"
                  >
                    <span>
                      {loading ? 'CREATING ACCOUNT...' : 'Create account'}
                    </span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </form>

                <p className="text-xs text-[#A5AEC0] text-center mt-5">
                  Already have an account?{' '}
                  <Link
                    to="/login"
                    className="text-[#FF8A24] hover:underline font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </>
            )}
          </div>
        </div>

        <div className="text-center lg:text-left font-mono text-[10px] text-[#5D667E]">
          © 2026 FITTRACK
        </div>
      </div>
    </div>
  );
};
