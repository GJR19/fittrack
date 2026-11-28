import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Lock, LogOut, Save, UserCheck } from 'lucide-react';
import { SectionLabel } from '../components/common/SectionLabel';
import { FITNESS_GOALS, WORKOUT_TYPES } from '../data/demoData';
import { useAuth } from '../hooks/useAuth';

export const ProfilePage: React.FC = () => {
  const { user, updateProfile, updatePassword, logout } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [email] = useState(user?.email ?? '');
  const [age, setAge] = useState(user?.age ? String(user.age) : '');
  const [heightCm, setHeightCm] = useState(
    user?.heightCm ? String(user.heightCm) : ''
  );
  const [weightKg, setWeightKg] = useState(
    user?.weightKg ? String(user.weightKg) : ''
  );
  const [fitnessGoal, setFitnessGoal] = useState(user?.fitnessGoal ?? '');
  const [preferredWorkoutType, setPreferredWorkoutType] = useState(
    user?.preferredWorkoutType ?? ''
  );
  const [savedNotice, setSavedNotice] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [saving, setSaving] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordError, setPasswordError] = useState('');
  const [updatingPassword, setUpdatingPassword] = useState(false);

  const handlePasswordUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSaved(false);
    if (newPassword.length < 6) {
      setPasswordError('Password must be at least 6 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('Passwords do not match.');
      return;
    }

    setUpdatingPassword(true);
    const res = await updatePassword(newPassword);
    setUpdatingPassword(false);
    if (!res.success) {
      setPasswordError(res.error || 'Unable to update password.');
      return;
    }
    setNewPassword('');
    setConfirmNewPassword('');
    setPasswordSaved(true);
    window.setTimeout(() => setPasswordSaved(false), 3500);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaveError('');
    try {
      await updateProfile({
        ...user,
        fullName: fullName.trim() || user.fullName,
        age: age ? parseInt(age, 10) : undefined,
        heightCm: heightCm ? parseInt(heightCm, 10) : undefined,
        weightKg: weightKg ? parseFloat(weightKg) : undefined,
        fitnessGoal: fitnessGoal || 'General Fitness & Consistency',
        preferredWorkoutType: preferredWorkoutType || 'Strength Training',
      });
      setSavedNotice(true);
      window.setTimeout(() => setSavedNotice(false), 3000);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'Unable to save profile.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/login');
  };

  const initial = fullName.trim().charAt(0).toUpperCase() || 'A';

  return (
    <div>
      <SectionLabel text="ACCOUNT" />
      <h1 className="font-editorial font-black uppercase text-3xl sm:text-4xl text-white">
        PROFILE &amp; <span className="text-gradient-fire">SETTINGS</span>
      </h1>
      <p className="text-sm text-[#A5AEC0] mt-2 max-w-xl">
        Your weight is used to estimate calories (clearly marked as estimates
        everywhere they appear). Private details stay in your account.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-7 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* Personal Details Card */}
          <form onSubmit={handleSave} className="card-surface p-6 space-y-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
            PERSONAL DETAILS
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                FULL NAME
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input-dark"
                required
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                EMAIL (SIGN-IN)
              </label>
              <input
                type="email"
                value={email}
                disabled
                className="input-dark opacity-70 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                AGE (OPTIONAL)
              </label>
              <input
                type="number"
                min={10}
                max={100}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                className="input-dark"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                HEIGHT, CM (OPTIONAL)
              </label>
              <input
                type="number"
                min={80}
                max={250}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="input-dark"
              />
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                WEIGHT, KG (OPTIONAL)
              </label>
              <input
                type="number"
                min={30}
                max={300}
                step={0.5}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="input-dark"
              />
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#5D667E] mt-1.5">
                USED FOR CALORIE ESTIMATES
              </p>
            </div>

            <div>
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                FITNESS GOAL
              </label>
              <select
                value={fitnessGoal}
                onChange={(e) => setFitnessGoal(e.target.value)}
                className="input-dark"
              >
                <option value="">Choose a goal</option>
                {FITNESS_GOALS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                PREFERRED WORKOUT TYPE
              </label>
              <select
                value={preferredWorkoutType}
                onChange={(e) => setPreferredWorkoutType(e.target.value)}
                className="input-dark sm:max-w-xs"
              >
                <option value="">Choose a workout type</option>
                {WORKOUT_TYPES.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="btn-fire px-5 py-2.5 disabled:opacity-60"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? 'SAVING...' : 'SAVE PROFILE'}</span>
            </button>
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                <Check className="w-4 h-4" />
                Profile saved
              </span>
            )}
            {saveError && (
              <span className="font-mono text-xs text-[#EF2929]">
                {saveError}
              </span>
            )}
          </div>
        </form>

          {/* Reset Password Card */}
          <form
            onSubmit={handlePasswordUpdate}
            className="card-surface p-6 space-y-5"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
                SECURITY
              </p>
              <h2 className="font-display font-extrabold uppercase text-lg text-white mt-1.5">
                RESET PASSWORD
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                  NEW PASSWORD
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="input-dark"
                  required
                />
              </div>

              <div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E7891] mb-1.5">
                  CONFIRM NEW PASSWORD
                </label>
                <input
                  type="password"
                  value={confirmNewPassword}
                  onChange={(e) => setConfirmNewPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="input-dark"
                  required
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                disabled={updatingPassword}
                className="btn-dark-outline px-5 py-2.5 border-[#FF6B25]/50 hover:border-[#FF6B25] disabled:opacity-60"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>
                  {updatingPassword ? 'UPDATING...' : 'UPDATE PASSWORD'}
                </span>
              </button>
              {passwordSaved && (
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-400">
                  <Check className="w-4 h-4" />
                  Password updated
                </span>
              )}
              {passwordError && (
                <span className="font-mono text-xs text-[#EF2929]">
                  {passwordError}
                </span>
              )}
            </div>
          </form>
        </div>

        {/* Right Account Card */}
        <div className="lg:col-span-4 card-surface p-6">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF8A24]">
            ACCOUNT
          </p>

          <div className="flex items-center gap-3.5 mt-5">
            <div className="w-11 h-11 rounded-[4px] bg-gradient-fire flex items-center justify-center font-display font-black text-lg text-[#0C1018] shrink-0">
              {initial}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white truncate">{fullName}</p>
              <p className="font-mono text-[11px] text-[#6E7891] truncate">
                {email}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#252B3B] space-y-3">
            <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E7891]">
              <UserCheck className="w-3.5 h-3.5 text-[#FF8A24]" />
              <span>SUPABASE ACCOUNT CONNECTED</span>
            </p>
            <button
              type="button"
              onClick={handleSignOut}
              className="btn-dark-outline w-full py-2.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
