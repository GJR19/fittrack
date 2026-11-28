import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import { Logo } from '../components/common/Logo';
import { useAuth } from '../hooks/useAuth';

const AUTH_IMAGE =
  'https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?auto=format&fit=crop&w=1400&q=80';

export const ResetPasswordPage: React.FC = () => {
  const { updatePassword } = useAuth();
  const navigate = useNavigate();

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    const res = await updatePassword(newPassword);
    setLoading(false);

    if (!res.success) {
      setError(
        res.error ||
          'Recovery session missing or expired. Request a fresh reset link from Login.'
      );
      return;
    }

    setSuccess(true);
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-[#0C1018]">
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

      <div className="bg-[#101522] flex flex-col justify-between p-6 sm:p-10">
        <div>
          <Logo to="/" />
        </div>

        <div className="w-full max-w-[390px] mx-auto my-10 animate-page-enter">
          <div className="bg-[#121726] border border-[#252B3B] rounded-[6px] p-7 shadow-2xl">
            {success ? (
              <div className="text-center py-2 space-y-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h2 className="font-display font-bold text-xl text-white">
                  Password updated
                </h2>
                <p className="text-xs text-[#A5AEC0]">
                  Your password has been reset. You can continue directly to your
                  dashboard.
                </p>
                <button
                  type="button"
                  onClick={() => navigate('/dashboard')}
                  className="btn-fire w-full py-2.5"
                >
                  GO TO DASHBOARD
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display font-bold text-xl text-white text-center">
                  Set a new password
                </h2>
                <p className="text-xs text-[#A5AEC0] text-center mt-1">
                  Enter and confirm your new FITTRACK password below.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      New password
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="input-dark bg-[#181E2E]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#D1D6E2] mb-1.5">
                      Confirm new password
                    </label>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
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
                    <Lock className="w-3.5 h-3.5" />
                    <span>{loading ? 'UPDATING...' : 'UPDATE PASSWORD'}</span>
                  </button>
                </form>

                <p className="text-xs text-[#A5AEC0] text-center mt-5">
                  <Link
                    to="/login"
                    className="text-[#FF8A24] hover:underline font-medium"
                  >
                    Back to sign in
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
