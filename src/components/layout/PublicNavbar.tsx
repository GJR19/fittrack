import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from '../common/Logo';
import { PUBLIC_NAV_ITEMS } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';

export const PublicNavbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    const hash = href.split('#')[1];
    if (location.pathname === '/' && hash) {
      e.preventDefault();
      const el = document.getElementById(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
      setMobileOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0C1018] border-b border-[#252B3B]">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Logo to="/" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {PUBLIC_NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className={`font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                idx === 0
                  ? 'text-[#FF6B25]'
                  : 'text-[#A5AEC0] hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Auth Actions */}
        <div className="hidden md:flex items-center gap-6">
          {isAuthenticated ? (
            <Link to="/dashboard" className="btn-fire px-4 py-2">
              DASHBOARD
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="font-mono text-[11px] tracking-[0.16em] uppercase text-white hover:text-[#FF6B25] transition-colors"
              >
                LOGIN
              </Link>
              <Link to="/register" className="btn-fire px-4 py-2">
                GET STARTED
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 text-[#A5AEC0] hover:text-white"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0C1018] border-b border-[#252B3B] px-5 py-4 space-y-3">
          {PUBLIC_NAV_ITEMS.map((item, idx) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className={`block font-mono text-xs tracking-[0.16em] uppercase py-1.5 ${
                idx === 0 ? 'text-[#FF6B25]' : 'text-[#A5AEC0]'
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#252B3B] flex items-center gap-3">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                onClick={() => setMobileOpen(false)}
                className="btn-fire px-4 py-2.5 w-full"
              >
                OPEN DASHBOARD
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-dark-outline px-4 py-2.5 flex-1"
                >
                  LOGIN
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="btn-fire px-4 py-2.5 flex-1"
                >
                  GET STARTED
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
