import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AlertCircle, Menu, X } from 'lucide-react';
import { Sidebar } from './Sidebar';
import { Logo } from '../common/Logo';
import { useFitTrackData } from '../../hooks/useFitTrackData';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { dataError, clearDataError } = useFitTrackData();
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#101522] text-white flex flex-col lg:flex-row">
      {/* Mobile Top Header */}
      <div className="lg:hidden sticky top-0 z-30 h-14 bg-[#0C1018] border-b border-[#252B3B] px-4 flex items-center justify-between">
        <Logo to="/" size="sm" />
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="p-2 text-[#A5AEC0] hover:text-white"
          aria-label="Open navigation menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      </div>

      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <main className="flex-1 min-w-0 px-5 sm:px-8 lg:px-10 py-8 lg:py-10">
        <div className="max-w-[1180px] mx-auto">
          {dataError && (
            <div className="mb-6 bg-[#EF2929]/10 border border-[#EF2929]/40 rounded-[4px] px-4 py-3 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs font-mono text-[#FCA5A5]">
                <AlertCircle className="w-4 h-4 text-[#EF2929] shrink-0 mt-0.5" />
                <span>
                  Database sync error: {dataError}. Make sure you have executed{' '}
                  <code>supabase/schema.sql</code> in your Supabase SQL Editor.
                </span>
              </div>
              <button
                type="button"
                onClick={clearDataError}
                className="text-[#A5AEC0] hover:text-white p-0.5"
                aria-label="Dismiss database error"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
          <div key={location.pathname} className="animate-page-enter">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
