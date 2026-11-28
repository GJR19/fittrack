import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, Play } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { useAuth } from '../hooks/useAuth';

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1400&q=80';

export const LoginPage: React.FC = () => {
  const { isAuthenticated, login, sendPasswordResetEmail } = useAuth();
  const navigate = useNavigate();

  const [mode, setMode] = useState<'login' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (!res.success) {
      setError(res.error || 'Unable to sign in.');
      return;
    }
    navigate('/dashboard');
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setLoading(true);
    const res = await sendPasswordResetEmail(email);
    setLoading(false);
    if (!res.success) {
      setError(res.error || 'Could not send reset email.');
      return;
    }
    setResetSent(true);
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

        <div className="w-full max-w-[390px] mx-auto my-10 animate-page-enter">
          <div className="bg-[#121726] border border-[#252B3B] rounded-[6px] p-7 shadow-2xl">
            {mode === 'forgot' ? (
              resetSent ? (
                <div className="text-center py-2 space-y-4">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h2 className="font-display font-bold text-xl text-white">
                    Reset link sent
                  </h2>
                  <p className="text-xs text-[#A5AEC0] leading-relaxed">
                    Check <span className="text-white font-medium">{email}</span>{' '}
                    for a password reset link. Clicking it will let you set a new
                    password.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setResetSent(false);
                      setError('');
                    }}
                    className="btn-fire w-full py-2.5"
                  >
                    BACK TO SIGN IN
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError('');
                    }}
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5AEC0] hover:text-white mb-4"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>BACK TO SIGN IN</span>
                  </button>

                  <h2 className="font-display font-bold text-xl text-white">
                    Forgot your password?
                  </h2>
                  <p className="text-xs text-[#A5AEC0] mt-1 leading-relaxed">
                    Enter your account email and we&apos;ll send a link to reset
                    your password.
                  </p>

                  <form onSubmit={handleForgotSubmit} className="mt-5 space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                        Email address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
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
                      className="btn-fire w-full py-2.5 disabled:opacity-60"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>{loading ? 'SENDING...' : 'SEND RESET LINK'}</span>
                    </button>
                  </form>
                </>
              )
            ) : (
              <>
                <h2 className="font-display font-bold text-xl text-white text-center">
                  Continue to FITTRACK
                </h2>
                <p className="text-xs text-[#A5AEC0] text-center mt-1">
                  Sign in to access your plans, tracker, and analytics.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-medium text-[#D1D6E2]">
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setResetSent(false);
                          setError('');
                        }}
                        className="text-[11px] font-medium text-[#FF8A24] hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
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
                    <span>{loading ? 'SIGNING IN...' : 'Continue'}</span>
                    <Play className="w-3 h-3 fill-current" />
                  </button>
                </form>

                <p className="text-xs text-[#A5AEC0] text-center mt-5">
                  Don&apos;t have an account?{' '}
                  <Link
                    to="/register"
                    className="text-[#FF8A24] hover:underline font-medium"
                  >
                    Create account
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
