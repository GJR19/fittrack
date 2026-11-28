import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { authService, RegisterParams } from '../services/authService';
import { AuthState, UserProfile } from '../types';

interface AuthContextValue extends AuthState {
  loading: boolean;
  login: (
    email: string,
    password: string
  ) => Promise<{ success: boolean; error?: string }>;
  register: (params: RegisterParams) => Promise<{
    success: boolean;
    needsEmailConfirmation?: boolean;
    error?: string;
  }>;
  sendPasswordResetEmail: (
    email: string
  ) => Promise<{ success: boolean; error?: string }>;
  updatePassword: (
    newPassword: string
  ) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (profile: UserProfile) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    authService
      .getCurrentUserProfile()
      .then((profile) => {
        if (!active) return;
        setState({
          isAuthenticated: Boolean(profile),
          user: profile,
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        if (active) {
          setState({ isAuthenticated: false, user: null });
          setLoading(false);
        }
        return;
      }
      authService.getCurrentUserProfile().then((profile) => {
        if (active) {
          setState({
            isAuthenticated: Boolean(profile),
            user: profile,
          });
          setLoading(false);
        }
      });
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    const res = await authService.login(email, password);
    if (res.success && res.user) {
      setState({ isAuthenticated: true, user: res.user });
      return { success: true };
    }
    return { success: false, error: res.error };
  };

  const register = async (params: RegisterParams) => {
    const res = await authService.register(params);
    if (res.success && res.user) {
      setState({ isAuthenticated: true, user: res.user });
    }
    return {
      success: res.success,
      needsEmailConfirmation: res.needsEmailConfirmation,
      error: res.error,
    };
  };

  const sendPasswordResetEmail = async (email: string) => {
    return authService.sendPasswordResetEmail(email);
  };

  const updatePassword = async (newPassword: string) => {
    return authService.updatePassword(newPassword);
  };

  const updateProfile = async (profile: UserProfile) => {
    const saved = await authService.updateProfile(profile);
    setState({ isAuthenticated: true, user: saved });
  };

  const logout = async () => {
    await authService.logout();
    setState({ isAuthenticated: false, user: null });
  };

  return (
    <AuthContext.Provider
      value={{
        ...state,
        loading,
        login,
        register,
        sendPasswordResetEmail,
        updatePassword,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
