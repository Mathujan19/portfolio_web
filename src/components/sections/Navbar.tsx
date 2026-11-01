'use client';

import { useState, useEffect, useCallback } from 'react';

export default function Navbar() {
  const [time, setTime] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const sriLankaTime = new Date(
        now.toLocaleString('en-US', { timeZone: 'Asia/Colombo' })
      );
      const h = String(sriLankaTime.getHours()).padStart(2, '0');
      const m = String(sriLankaTime.getMinutes()).padStart(2, '0');
      const s = String(sriLankaTime.getSeconds()).padStart(2, '0');
      setTime(`${h}:${m}:${s}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'py-3 shadow-[0_4px_30px_rgba(0,0,0,0.5)] backdrop-blur-xl bg-[#060807]/90'
          : 'py-5 bg-[#060807]'
      }`}
      style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="max-w-[1800px] mx-auto px-6 flex items-center justify-between">
        {/* Left: Monogram + Name + Role */}
        <div className="flex items-center gap-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-sm font-bold text-[#00E676] shrink-0"
            style={{ border: '1.5px solid #00E676' }}
          >
            VM
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span className="text-white text-sm font-medium tracking-wide">
              Vimalarajah Mathujan
            </span>
            <span className="text-white/20">|</span>
            <span className="text-white/40 text-sm">AI &amp; ML Engineer</span>
          </div>
        </div>

        {/* Center: Live Clock */}
        <div className="hidden md:flex items-center font-mono text-xs tracking-[0.2em] text-white/50 uppercase">
          <span className="text-white/30">Sri Lanka</span>
          <span className="mx-2 text-white/20">—</span>
          <span className="text-white/70 tabular-nums">{time}</span>
        </div>

        {/* Right: Theme Toggle + Menu */}
        <div className="flex items-center gap-3">
          {/* Sun/Moon Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            className="w-10 h-10 rounded-full flex items-center justify-center text-white/50 hover:text-white transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Menu Button */}
          <button
            className="flex items-center gap-2 px-6 py-2 rounded-full text-white text-sm font-medium tracking-wide transition-all duration-200 hover:bg-white/5"
            style={{
              backgroundColor: '#0E1311',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <span>MENU</span>
            <span className="text-white/40">+</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
