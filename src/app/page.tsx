'use client';

import React, { useState, useEffect, useMemo, useSyncExternalStore } from 'react';
import {
  ACHIEVEMENTS,
  PILLARS,
  PROJECTS,
  ROLE_PROFILES,
  parseRoleFromParam,
  type PillarId,
  type ProjectCategory,
  type RoleKey,
} from './portfolioData';

const subscribeNoop = () => () => {};

function subscribeRoleUrl(callback: () => void) {
  window.addEventListener('popstate', callback);
  window.addEventListener('portfolio-role-change', callback);
  return () => {
    window.removeEventListener('popstate', callback);
    window.removeEventListener('portfolio-role-change', callback);
  };
}

function getClientRole(): RoleKey {
  const params = new URLSearchParams(window.location.search);
  const paramRole = params.get('role') ?? params.get('track') ?? params.get('focus');
  return parseRoleFromParam(paramRole);
}

function getServerRole(): RoleKey {
  return 'overview';
}

function PillarIllustration({ id }: { id: PillarId }) {
  if (id === 'ai') {
    return (
      <svg viewBox="0 0 260 170" fill="none" style={{ width: '100%', height: '100%' }}>
        <g className="anim-plane-bot">
          <polygon
            points="0,-25 90,15 0,55 -90,15"
            fill="rgba(255,255,255,0.015)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          <line x1="-45" y1="-5" x2="45" y2="35" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
          <line x1="-45" y1="35" x2="45" y2="-5" stroke="rgba(255,255,255,0.08)" strokeWidth="0.8" />
        </g>

        <g className="anim-plane-mid">
          <polygon
            points="0,-25 90,15 0,55 -90,15"
            fill="rgba(0, 230, 118, 0.08)"
            stroke="#00E676"
            strokeWidth="1.6"
          />
          <polygon
            points="0,-12 60,15 0,42 -60,15"
            fill="#00E676"
            fillOpacity="0.85"
            stroke="#00E676"
            strokeWidth="1.5"
          />
          <line x1="0" y1="-12" x2="0" y2="42" stroke="#060807" strokeWidth="1.5" opacity="0.4" />
        </g>

        <g className="anim-plane-top">
          <polygon
            points="0,-25 90,15 0,55 -90,15"
            fill="none"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <line x1="-45" y1="-5" x2="45" y2="35" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
          <line x1="-45" y1="35" x2="45" y2="-5" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
        </g>

        <line x1="40" y1="65" x2="40" y2="135" stroke="rgba(0,230,118,0.25)" strokeDasharray="2 2" />
        <line x1="220" y1="65" x2="220" y2="135" stroke="rgba(0,230,118,0.25)" strokeDasharray="2 2" />
      </svg>
    );
  }

  if (id === 'data') {
    return (
      <svg viewBox="0 0 260 170" fill="none" style={{ width: '100%', height: '100%' }}>
        <g className="anim-surround-cube">
          {[
            { cx: 80, cy: 90 },
            { cx: 180, cy: 90 },
            { cx: 105, cy: 125 },
            { cx: 155, cy: 125 },
            { cx: 105, cy: 55 },
            { cx: 155, cy: 55 },
          ].map((pos, idx) => (
            <g key={idx} transform={`translate(${pos.cx}, ${pos.cy})`}>
              <polygon
                points="0,-16 26,0 0,16 -26,0"
                fill="rgba(255,255,255,0.015)"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
              <polygon
                points="-26,0 0,16 0,42 -26,26"
                fill="rgba(255,255,255,0.02)"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
              <polygon
                points="26,0 0,16 0,42 26,26"
                fill="rgba(255,255,255,0.01)"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>

        <g className="anim-core-cube">
          <polygon points="0,-18 30,0 0,18 -30,0" fill="#00E676" stroke="#00E676" strokeWidth="1.5" />
          <polygon points="-30,0 0,18 0,46 -30,28" fill="#00A854" stroke="#00E676" strokeWidth="1.5" />
          <polygon points="30,0 0,18 0,46 30,28" fill="#007E3F" stroke="#00E676" strokeWidth="1.5" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 260 170" fill="none" style={{ width: '100%', height: '100%' }}>
      <g className="anim-step-l" transform="translate(130, 40)">
        <polygon points="0,-14 22,0 0,14 -22,0" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <polygon points="-22,0 0,14 0,34 -22,20" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        <polygon points="22,0 0,14 0,34 22,20" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
      </g>
      <g className="anim-step-r" transform="translate(95, 68)">
        <polygon points="0,-14 22,0 0,14 -22,0" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <polygon points="-22,0 0,14 0,34 -22,20" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <polygon points="22,0 0,14 0,34 22,20" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      </g>
      <g className="anim-step-l" transform="translate(165, 68)">
        <polygon points="0,-14 22,0 0,14 -22,0" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <polygon points="-22,0 0,14 0,34 -22,20" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
        <polygon points="22,0 0,14 0,34 22,20" fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
      </g>
      <g className="anim-step-r" transform="translate(60, 96)">
        <polygon points="0,-14 22,0 0,14 -22,0" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <polygon points="-22,0 0,14 0,34 -22,20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <polygon points="22,0 0,14 0,34 22,20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      </g>
      <g className="anim-step-l" transform="translate(200, 96)">
        <polygon points="0,-14 22,0 0,14 -22,0" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <polygon points="-22,0 0,14 0,34 -22,20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <polygon points="22,0 0,14 0,34 22,20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
      </g>

      <g className="anim-pyramid-center">
        <polygon points="0,-18 30,0 0,18 -30,0" fill="#00E676" stroke="#00E676" strokeWidth="1.6" />
        <polygon points="-30,0 0,18 0,44 -30,26" fill="#00A854" stroke="#00E676" strokeWidth="1.6" />
        <polygon points="30,0 0,18 0,44 30,26" fill="#007E3F" stroke="#00E676" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

export default function Portfolio() {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const activeRole = useSyncExternalStore(subscribeRoleUrl, getClientRole, getServerRole);

  const [time, setTime] = useState<string>('22:00:56');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastDismissed, setToastDismissed] = useState<boolean>(false);
  const [activeProjectTab, setActiveProjectTab] = useState<'all' | ProjectCategory>('all');
  const [activeAchievementTab, setActiveAchievementTab] = useState<'all' | 'certification' | 'competition'>('all');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorTrailing, setCursorTrailing] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState<boolean>(false);
  const [etaCount, setEtaCount] = useState<number>(12);

  // Sync document title when active role changes
  useEffect(() => {
    document.title = ROLE_PROFILES[activeRole].pageTitle;
  }, [activeRole]);

  const handleSelectRole = (role: RoleKey) => {
    setActiveProjectTab('all');
    const url = new URL(window.location.href);
    if (role === 'overview') {
      url.searchParams.delete('role');
    } else {
      url.searchParams.set('role', role);
    }
    window.history.replaceState({}, '', url.toString());
    window.dispatchEvent(new Event('portfolio-role-change'));
  };

  // Live Sri Lanka Clock (Colombo Timezone)
  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const slTime = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Colombo',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
        setTime(slTime);
      } catch {
        const d = new Date();
        setTime(d.toTimeString().split(' ')[0]);
      }
    };
    const initialTick = setTimeout(updateTime, 0);
    const interval = setInterval(updateTime, 1000);
    return () => {
      clearTimeout(initialTick);
      clearInterval(interval);
    };
  }, []);

  // ETA Countdown live simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setEtaCount((prev) => (prev <= 1 ? 15 : prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Smooth Cursor Follower (Desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    let animationFrameId: number;
    const smoothFollow = () => {
      setCursorTrailing((prev) => ({
        x: prev.x + (cursorPos.x - prev.x) * 0.16,
        y: prev.y + (cursorPos.y - prev.y) * 0.16,
      }));
      animationFrameId = requestAnimationFrame(smoothFollow);
    };
    animationFrameId = requestAnimationFrame(smoothFollow);
    return () => cancelAnimationFrame(animationFrameId);
  }, [cursorPos]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('vimalarajahmathujan@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const profile = ROLE_PROFILES[activeRole];

  // Section links for the partial floating menu
  const menuSections = [
    { label: 'ABOUT', href: '#about', num: '01' },
    { label: 'CORE PILLARS', href: '#pillars', num: '02' },
    { label: 'FEATURED PROJECTS', href: '#projects', num: '03' },
    { label: 'HONORS & CERTS', href: '#achievements', num: '04' },
    { label: 'GET IN TOUCH', href: '#contact', num: '05' },
  ];

  const orderedPillars = useMemo(
    () => profile.pillarOrder.map((id) => PILLARS[id]),
    [profile.pillarOrder]
  );

  const orderedProjects = useMemo(() => {
    const map = new Map(PROJECTS.map((p) => [p.id, p]));
    return profile.projectOrder
      .map((id) => map.get(id))
      .filter((p): p is NonNullable<typeof p> => Boolean(p));
  }, [profile.projectOrder]);

  const filteredProjects = useMemo(
    () =>
      activeProjectTab === 'all'
        ? orderedProjects
        : orderedProjects.filter((p) => p.categories.includes(activeProjectTab)),
    [activeProjectTab, orderedProjects]
  );

  const projectTabCounts = useMemo(
    () => ({
      all: PROJECTS.length,
      ai: PROJECTS.filter((p) => p.categories.includes('ai')).length,
      data: PROJECTS.filter((p) => p.categories.includes('data')).length,
      software: PROJECTS.filter((p) => p.categories.includes('software')).length,
    }),
    []
  );

  const orderedAchievements = useMemo(() => {
    const map = new Map(ACHIEVEMENTS.map((a) => [a.id, a]));
    return profile.achievementOrder
      .map((id) => map.get(id))
      .filter((a): a is NonNullable<typeof a> => Boolean(a));
  }, [profile.achievementOrder]);

  const filteredAchievements = useMemo(
    () =>
      activeAchievementTab === 'all'
        ? orderedAchievements
        : orderedAchievements.filter((a) => a.kind === activeAchievementTab),
    [activeAchievementTab, orderedAchievements]
  );

  const achievementCounts = useMemo(
    () => ({
      all: ACHIEVEMENTS.length,
      certification: ACHIEVEMENTS.filter((a) => a.kind === 'certification').length,
      competition: ACHIEVEMENTS.filter((a) => a.kind === 'competition').length,
    }),
    []
  );

  const roleKeys: RoleKey[] = ['overview', 'ai', 'se', 'de', 'bi', 'da'];

  return (
    <div
      className="portfolio-root"
      style={{
        backgroundColor: '#060807',
        color: '#FFFFFF',
        minHeight: '100vh',
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        position: 'relative',
        overflowX: 'hidden',
        cursor: 'default',
      }}
    >
      {/* ── Global Styles & Responsive Media Queries ── */}
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        html {
          scroll-behavior: smooth;
        }

        ::selection {
          background: #00E676;
          color: #060807;
        }

        /* Ambient scanline / grid texture */
        .grid-backdrop {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background-image: 
            linear-gradient(rgba(0, 230, 118, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 230, 118, 0.025) 1px, transparent 1px);
          background-size: 80px 80px;
          pointer-events: none;
          z-index: 0;
        }

        /* Ambient radial glow */
        .ambient-glow-1 {
          position: fixed;
          top: 10%;
          right: 5%;
          width: 650px;
          height: 650px;
          background: radial-gradient(circle, rgba(0, 230, 118, 0.05) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .ambient-glow-2 {
          position: fixed;
          bottom: 20%;
          left: 5%;
          width: 550px;
          height: 550px;
          background: radial-gradient(circle, rgba(0, 230, 118, 0.035) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        .mono {
          font-family: 'JetBrains Mono', monospace;
        }

        /* Pulse Dot */
        @keyframes pulseGreen {
          0% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0.7); }
          70% { box-shadow: 0 0 0 8px rgba(0, 230, 118, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 230, 118, 0); }
        }

        .pulsing-dot {
          width: 8px;
          height: 8px;
          background-color: #00E676;
          border-radius: 50%;
          display: inline-block;
          animation: pulseGreen 2s infinite;
        }

        /* Floating badge animation */
        @keyframes gentleFloat {
          0%, 100% { transform: translateY(0px) rotate(-6deg); }
          50% { transform: translateY(-8px) rotate(-4deg); }
        }

        .floating-hello {
          animation: gentleFloat 4s ease-in-out infinite;
        }

        /* Rotating torus animation */
        @keyframes subtleSpin {
          0% { transform: rotate(0deg); }
          50% { transform: rotate(3deg) scale(1.02); }
          100% { transform: rotate(0deg); }
        }

        .torus-motion {
          animation: subtleSpin 9s ease-in-out infinite;
          transform-origin: center;
        }

        /* ── BUILDING BLOCK ANIMATIONS FOR CORE PILLARS ── */
        @keyframes floatPlanesTop {
          0%, 100% { transform: translate(130px, 48px); }
          50% { transform: translate(130px, 42px); }
        }
        @keyframes floatPlanesMid {
          0%, 100% { transform: translate(130px, 85px) scale(1); filter: drop-shadow(0 0 10px rgba(0,230,118,0.4)); }
          50% { transform: translate(130px, 83px) scale(1.03); filter: drop-shadow(0 0 22px rgba(0,230,118,0.75)); }
        }
        @keyframes floatPlanesBot {
          0%, 100% { transform: translate(130px, 122px); }
          50% { transform: translate(130px, 126px); }
        }

        .anim-plane-top { animation: floatPlanesTop 4s ease-in-out infinite; }
        .anim-plane-mid { animation: floatPlanesMid 3.5s ease-in-out infinite; }
        .anim-plane-bot { animation: floatPlanesBot 4.5s ease-in-out infinite; }

        /* Cube Matrix Pulse & Float */
        @keyframes pulseCoreCube {
          0%, 100% { transform: translate(130px, 75px) scale(1); filter: drop-shadow(0 0 12px rgba(0,230,118,0.45)); }
          50% { transform: translate(130px, 72px) scale(1.06); filter: drop-shadow(0 0 28px rgba(0,230,118,0.9)); }
        }
        @keyframes floatSurroundCubes {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-4px); }
        }

        .anim-core-cube { animation: pulseCoreCube 3.2s ease-in-out infinite; }
        .anim-surround-cube { animation: floatSurroundCubes 4s ease-in-out infinite; }

        /* Stepped Pyramid Blocks */
        @keyframes floatPyramidCenter {
          0%, 100% { transform: translate(130px, 96px) scale(1); filter: drop-shadow(0 0 12px rgba(0,230,118,0.45)); }
          50% { transform: translate(130px, 91px) scale(1.05); filter: drop-shadow(0 0 25px rgba(0,230,118,0.85)); }
        }
        @keyframes floatStepBlockL {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        @keyframes floatStepBlockR {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-3px); }
        }

        .anim-pyramid-center { animation: floatPyramidCenter 3.6s ease-in-out infinite; }
        .anim-step-l { animation: floatStepBlockL 4.2s ease-in-out infinite; }
        .anim-step-r { animation: floatStepBlockR 4.8s ease-in-out infinite; }

        /* Watermark Number Glow */
        .watermark-num {
          font-family: 'Inter', sans-serif;
          font-weight: 800;
          font-size: 150px;
          line-height: 1;
          color: rgba(0, 230, 118, 0.04);
          position: absolute;
          top: -25px;
          left: 20px;
          user-select: none;
          pointer-events: none;
          transition: color 0.3s ease;
        }

        .pillar-card:hover .watermark-num {
          color: rgba(0, 230, 118, 0.1);
        }

        /* Card Interactive Hover */
        .pillar-card {
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .pillar-card:hover {
          transform: translateY(-8px);
          border-color: rgba(0, 230, 118, 0.45) !important;
          box-shadow: 0 22px 50px -15px rgba(0, 230, 118, 0.18);
        }

        /* Rich Hover Motion on Project & Achievement Cards */
        .showcase-card {
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .showcase-card:hover {
          transform: translateY(-8px) scale(1.012);
          border-color: rgba(0, 230, 118, 0.48) !important;
          box-shadow: 0 28px 65px -15px rgba(0, 230, 118, 0.22);
        }

        .showcase-card:hover .project-arrow {
          transform: translateX(6px);
          color: #00E676;
        }

        .showcase-card:hover .project-mockup-inner {
          border-color: rgba(0, 230, 118, 0.3) !important;
          background-color: #0d1712 !important;
        }

        .project-arrow {
          transition: transform 0.25s ease, color 0.25s ease;
        }

        /* Marquee */
        @keyframes marqueeAnim {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marqueeAnim 32s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        /* Pill Badge */
        .badge-pill {
          display: inline-flex;
          align-items: center;
          padding: 6px 14px;
          border-radius: 9999px;
          font-size: 12px;
          font-family: 'JetBrains Mono', monospace;
          letter-spacing: 0.06em;
          border: 1px solid rgba(0, 230, 118, 0.25);
          background: rgba(0, 230, 118, 0.05);
          color: #00E676;
        }

        /* Core Skill Pill inside Pillars */
        .core-skill-pill {
          padding: 7px 14px;
          border-radius: 9999px;
          font-size: 12.5px;
          letter-spacing: 0.03em;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #0B120F;
          color: #B2C0B8;
          display: inline-flex;
          align-items: center;
          transition: all 0.2s ease;
        }
        .core-skill-pill:hover {
          border-color: #00E676;
          color: #00E676;
          background: rgba(0, 230, 118, 0.09);
          transform: translateY(-2px);
          box-shadow: 0 0 12px rgba(0, 230, 118, 0.2);
        }

        /* Partial Side Menu Item */
        .partial-menu-item {
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 16px;
          border-radius: 12px;
          background-color: #0A100D;
          border: 1px solid rgba(255, 255, 255, 0.06);
          color: #D1DDD6;
        }
        .partial-menu-item:hover {
          background-color: rgba(0, 230, 118, 0.09);
          border-color: rgba(0, 230, 118, 0.45);
          color: #00E676;
          transform: translateX(4px);
        }

        @keyframes fadeInOverlay {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* ── RESPONSIVE MEDIA QUERIES FOR ALL DEVICES ── */
        @media (hover: none) and (pointer: coarse) {
          .custom-cursor {
            display: none !important;
          }
        }

        /* On mobile screens (< 768px): Hide rigid pinned rail, show sleek centered modal sheet when opened */
        @media (max-width: 768px) {
          .pinned-side-menu-rail {
            display: none !important;
          }
          .header-nav {
            padding: 14px 20px !important;
          }
          .nav-center-clock {
            display: none !important;
          }
          .hero-container {
            padding: 40px 20px 60px !important;
          }
          .section-container {
            padding: 60px 20px !important;
          }
          .watermark-num {
            font-size: 110px !important;
            top: -15px !important;
            left: 10px !important;
          }
          .floating-contact-toast {
            right: 14px !important;
            left: 14px !important;
            bottom: 14px !important;
            max-width: calc(100vw - 28px) !important;
          }
          /* Centered flexible mobile menu card with touch backdrop */
          .partial-menu-drawer-wrapper {
            position: fixed !important;
            top: 50% !important;
            left: 50% !important;
            right: auto !important;
            transform: translate(-50%, -50%) !important;
            z-index: 5000 !important;
            width: calc(100vw - 36px) !important;
            max-width: 360px !important;
            display: flex !important;
            justify-content: center !important;
            pointer-events: none !important;
          }
          .partial-menu-drawer-wrapper:not(.is-open) {
            display: none !important;
          }
          .partial-menu-drawer-wrapper.is-open {
            pointer-events: auto !important;
            display: flex !important;
          }
          .partial-menu-drawer {
            width: 100% !important;
            max-width: 360px !important;
            height: auto !important;
            max-height: 88vh !important;
            overflow-y: auto !important;
            -webkit-overflow-scrolling: touch !important;
            border-radius: 20px !important;
            box-shadow: 0 20px 50px rgba(0,0,0,0.9), 0 0 30px rgba(0, 230, 118, 0.15) !important;
            transform: scale(0.95);
            transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
            opacity: 0;
          }
          .partial-menu-drawer.is-open {
            transform: scale(1) !important;
            opacity: 1 !important;
          }
        }

        @media (max-width: 992px) {
          .hero-split-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .about-split-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .showcase-grid {
            grid-template-columns: 1fr !important;
          }
          .hero-tilted-wrapper {
            margin-top: 20px;
            max-width: 480px;
            margin-left: auto;
            margin-right: auto;
          }
        }

        /* Custom Scrollbar */
        ::-webkit-scrollbar {
          width: 6px;
        }
        ::-webkit-scrollbar-track {
          background: #060807;
        }
        ::-webkit-scrollbar-thumb {
          background: #0E1A14;
          border-radius: 3px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #00E676;
        }
      `}</style>

      {/* ── Ambient Backgrounds ── */}
      <div className="grid-backdrop" />
      <div className="ambient-glow-1" />
      <div className="ambient-glow-2" />

      {/* ── Custom Cursor (Hidden on touch screens) ── */}
      <div
        className="custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          backgroundColor: '#00E676',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99999,
          transform: `translate3d(${cursorPos.x - 4}px, ${cursorPos.y - 4}px, 0)`,
          transition: 'transform 0.05s linear',
        }}
      />
      <div
        className="custom-cursor"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isHoveringInteractive ? '48px' : '28px',
          height: isHoveringInteractive ? '48px' : '28px',
          border: '1px solid rgba(0, 230, 118, 0.45)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 99998,
          transform: `translate3d(${cursorTrailing.x - (isHoveringInteractive ? 24 : 14)}px, ${
            cursorTrailing.y - (isHoveringInteractive ? 24 : 14)
          }px, 0)`,
          transition: 'width 0.25s ease, height 0.25s ease, border-color 0.25s ease',
          background: isHoveringInteractive ? 'rgba(0, 230, 118, 0.05)' : 'transparent',
        }}
      />

      {/* ── Touch Backdrop Overlay (Closes menu on tap outside) ── */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.72)',
            backdropFilter: 'blur(8px)',
            zIndex: 4998,
            animation: 'fadeInOverlay 0.2s ease',
          }}
        />
      )}

      {/* ─────────────────────────────────────────────────────────────
          NAVBAR
      ────────────────────────────────────────────────────────────── */}
      <header
        className="header-nav"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 1000,
          backgroundColor: 'rgba(6, 8, 7, 0.92)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '18px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Left: Monogram Logo & Name */}
        <a
          href="#"
          style={{ display: 'flex', alignItems: 'center', gap: '14px', textDecoration: 'none' }}
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              border: '1px solid rgba(0, 230, 118, 0.3)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#090E0C',
              fontSize: '13px',
              fontWeight: 700,
              letterSpacing: '0.05em',
              color: '#00E676',
              boxShadow: '0 0 15px rgba(0, 230, 118, 0.15)',
              flexShrink: 0,
            }}
          >
            VM
          </div>
          <div>
            <div style={{ fontSize: '14.5px', fontWeight: 600, color: '#FFFFFF', letterSpacing: '-0.01em' }}>
              Vimalarajah Mathujan
            </div>
            <div style={{ fontSize: '12px', color: '#8A9992', marginTop: '1px' }}>
              {profile.navSubtitle}
            </div>
          </div>
        </a>

        {/* Center: Monospace Live Location and Clock */}
        <div
          className="mono nav-center-clock"
          style={{
            fontSize: '12px',
            color: '#8A9992',
            letterSpacing: '0.12em',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span className="pulsing-dot" />
          <span>SRI LANKA</span>
          <span style={{ color: 'rgba(255,255,255,0.2)' }}>—</span>
          <span style={{ color: '#FFFFFF', fontWeight: 500 }} suppressHydrationWarning>
            {mounted ? time : '22:00:56'}
          </span>
        </div>

        {/* Right: Pill MENU Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            onMouseEnter={() => setIsHoveringInteractive(true)}
            onMouseLeave={() => setIsHoveringInteractive(false)}
            style={{
              padding: '9px 22px',
              borderRadius: '9999px',
              backgroundColor: menuOpen ? '#00E676' : '#0C120F',
              border: '1px solid ' + (menuOpen ? '#00E676' : 'rgba(255, 255, 255, 0.15)'),
              color: menuOpen ? '#060807' : '#FFFFFF',
              fontSize: '13px',
              fontFamily: '"JetBrains Mono", monospace',
              letterSpacing: '0.08em',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.25s ease',
              boxShadow: menuOpen ? '0 0 20px rgba(0, 230, 118, 0.4)' : 'none',
            }}
          >
            <span>MENU</span>
            <span style={{ fontWeight: 800 }}>{menuOpen ? '✕' : '+'}</span>
          </button>
        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: HERO SECTION (RESPONSIVE SPLIT)
      ────────────────────────────────────────────────────────────── */}
      <section
        className="hero-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '70px 40px 90px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          className="hero-split-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 0.9fr',
            gap: '60px',
            alignItems: 'center',
          }}
        >
          {/* Hero Left */}
          <div>
            {/* Top Monospace Tag with Green Dash */}
            <div
              className="mono"
              style={{
                fontSize: '12px',
                letterSpacing: '0.14em',
                color: '#8A9992',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                marginBottom: '26px',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ color: '#00E676', fontWeight: 700, fontSize: '16px' }}>—</span>
              <span>{profile.heroEyebrow}</span>
            </div>

            {/* Massive 2-Line Geometric Title */}
            <h1
              style={{
                fontSize: 'clamp(44px, 7vw, 102px)',
                fontWeight: 800,
                letterSpacing: '-0.035em',
                lineHeight: 0.94,
                marginBottom: '28px',
                wordBreak: 'break-word',
              }}
            >
              <span style={{ display: 'block', color: '#FFFFFF' }}>Vimalarajah</span>
              <span
                style={{
                  display: 'block',
                  color: '#00E676',
                  textShadow: '0 0 35px rgba(0, 230, 118, 0.32)',
                }}
              >
                Mathujan
              </span>
            </h1>

            {/* Subtitle */}
            <p
              style={{
                fontSize: 'clamp(18px, 2.5vw, 22px)',
                fontWeight: 500,
                color: '#FFFFFF',
                letterSpacing: '-0.01em',
                marginBottom: '14px',
              }}
            >
              {profile.heroSubtitle}
            </p>

            {/* Monospace Availability Text */}
            <div
              className="mono"
              style={{
                fontSize: '13.5px',
                color: '#A0ABA5',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '30px',
                flexWrap: 'wrap',
              }}
            >
              <span style={{ color: '#00E676', fontSize: '11px' }}>●</span>
              <span>{profile.availabilityText}</span>
            </div>

            {/* Highlighted Green Monospace Tagline */}
            <div
              style={{
                borderLeft: '2px solid #00E676',
                paddingLeft: '20px',
                margin: '26px 0 34px',
              }}
            >
              <p
                className="mono"
                style={{
                  fontSize: '14.5px',
                  lineHeight: 1.7,
                  color: '#00E676',
                  maxWidth: '540px',
                }}
              >
                {profile.heroQuoteLines[0]}
                <br />
                {profile.heroQuoteLines[1]}
              </p>
            </div>

            {/* Interactive CTAs */}
            <div style={{ display: 'flex', gap: '14px', alignItems: 'center', flexWrap: 'wrap' }}>
              <a
                href="#pillars"
                onMouseEnter={() => setIsHoveringInteractive(true)}
                onMouseLeave={() => setIsHoveringInteractive(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#00E676',
                  color: '#060807',
                  padding: '14px 28px',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  boxShadow: '0 0 25px rgba(0, 230, 118, 0.35)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                }}
              >
                <span>EXPLORE ARCHITECTURE</span>
                <span>↓</span>
              </a>

              <a
                href="#projects"
                onMouseEnter={() => setIsHoveringInteractive(true)}
                onMouseLeave={() => setIsHoveringInteractive(false)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#0A0F0D',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  color: '#D4DDD8',
                  padding: '14px 24px',
                  borderRadius: '9999px',
                  fontSize: '13px',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s, color 0.2s',
                }}
              >
                <span>VIEW CASE STUDIES</span>
                <span>→</span>
              </a>
            </div>
          </div>

          {/* Hero Right: Tilted Card with 3D Wireframe Torus & Hello Badge */}
          <div className="hero-tilted-wrapper" style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            {/* Tilted Emerald Badge Floating on Top-Left */}
            <div
              className="floating-hello mono"
              style={{
                position: 'absolute',
                top: '-16px',
                left: '20px',
                zIndex: 10,
                backgroundColor: '#00E676',
                color: '#060807',
                fontSize: '16px',
                fontWeight: 800,
                padding: '10px 24px',
                borderRadius: '12px',
                boxShadow: '0 10px 25px rgba(0, 230, 118, 0.4)',
                userSelect: 'none',
              }}
            >
              Hello!
            </div>

            {/* Tilted Dark Card */}
            <div
              style={{
                transform: 'rotate(-3.5deg)',
                width: '100%',
                maxWidth: '440px',
                backgroundColor: '#0A0F0D',
                border: '1px solid rgba(0, 230, 118, 0.24)',
                borderRadius: '24px',
                padding: '30px',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 45px rgba(0, 230, 118, 0.08)',
                transition: 'transform 0.4s ease, border-color 0.4s ease',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'linear-gradient(rgba(0, 230, 118, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 230, 118, 0.04) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                  pointerEvents: 'none',
                }}
              />

              {/* Card Top Metadata */}
              <div
                className="mono"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '11px',
                  color: '#8A9992',
                  letterSpacing: '0.12em',
                  marginBottom: '15px',
                  position: 'relative',
                  zIndex: 2,
                }}
              >
                <span>{profile.torusTopLabel}</span>
                <span style={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#00E676' }} />
                  LIVE
                </span>
              </div>

              {/* Center 3D Torus Wireframe SVG */}
              <div
                style={{
                  position: 'relative',
                  height: '280px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg
                  className="torus-motion"
                  viewBox="0 0 320 280"
                  fill="none"
                  style={{ width: '100%', height: '100%' }}
                >
                  <defs>
                    <radialGradient id="emeraldCoreGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#00E676" stopOpacity="0.25" />
                      <stop offset="70%" stopColor="#00E676" stopOpacity="0.05" />
                      <stop offset="100%" stopColor="#00E676" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <circle cx="160" cy="140" r="105" fill="url(#emeraldCoreGlow)" />

                  <ellipse cx="160" cy="140" rx="130" ry="85" stroke="rgba(255, 255, 255, 0.18)" strokeWidth="1" />
                  <ellipse cx="160" cy="140" rx="118" ry="76" stroke="rgba(255, 255, 255, 0.14)" strokeWidth="1" />
                  <ellipse cx="160" cy="140" rx="102" ry="64" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" />
                  <ellipse cx="160" cy="140" rx="84" ry="50" stroke="rgba(255, 255, 255, 0.1)" strokeWidth="1" />
                  <ellipse cx="160" cy="140" rx="60" ry="34" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
                  <ellipse cx="160" cy="140" rx="42" ry="22" stroke="rgba(255, 255, 255, 0.2)" strokeWidth="1" />

                  {[0, 20, 40, 60, 80, 100, 120, 140, 160].map((angle, idx) => {
                    const rad = (angle * Math.PI) / 180;
                    const cos = Math.cos(rad);
                    const rx = 40 + Math.abs(cos) * 45;
                    const ry = 80 - Math.abs(cos) * 15;
                    return (
                      <ellipse
                        key={idx}
                        cx="160"
                        cy="140"
                        rx={rx}
                        ry={ry}
                        stroke="rgba(255, 255, 255, 0.12)"
                        strokeWidth="0.8"
                        transform={`rotate(${angle - 90} 160 140)`}
                      />
                    );
                  })}

                  <ellipse
                    cx="160"
                    cy="145"
                    rx="132"
                    ry="82"
                    stroke="#00E676"
                    strokeWidth="1.8"
                    strokeDasharray="4 2"
                    style={{ filter: 'drop-shadow(0 0 8px rgba(0, 230, 118, 0.6))' }}
                  />
                  <ellipse cx="160" cy="135" rx="124" ry="78" stroke="#00E676" strokeWidth="1.2" opacity="0.85" />
                  <ellipse cx="160" cy="140" rx="46" ry="24" stroke="#00E676" strokeWidth="1.5" opacity="0.9" />

                  <line x1="160" y1="40" x2="160" y2="240" stroke="rgba(0, 230, 118, 0.3)" strokeDasharray="3 3" />
                  <circle cx="160" cy="40" r="3" fill="#00E676" />
                  <circle cx="160" cy="240" r="3" fill="#00E676" opacity="0.6" />
                </svg>
              </div>

              {/* Card Bottom Content */}
              <div style={{ marginTop: '16px', position: 'relative', zIndex: 2 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                  <div>
                    <h4
                      style={{
                        fontSize: '18px',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.01em',
                        marginBottom: '4px',
                      }}
                    >
                      {profile.torusTitle}
                    </h4>
                    <div className="mono" style={{ fontSize: '11px', color: '#8A9992', letterSpacing: '0.12em' }}>
                      {profile.torusSubtitle}
                    </div>
                  </div>
                  <div
                    className="mono"
                    style={{
                      fontSize: '12px',
                      fontWeight: 700,
                      color: '#00E676',
                      letterSpacing: '0.08em',
                    }}
                  >
                    [ VM ]
                  </div>
                </div>
              </div>
            </div>

            <div
              className="mono"
              style={{
                position: 'absolute',
                bottom: '-28px',
                right: '25px',
                fontSize: '11px',
                color: '#76857F',
                letterSpacing: '0.14em',
              }}
            >
              FIG. 01 — CONNECTED BY DESIGN
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION: ABOUT ME (#about)
      ────────────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="section-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '70px 40px 80px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          className="mono"
          style={{
            fontSize: '12px',
            letterSpacing: '0.14em',
            color: '#8A9992',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          <span style={{ color: '#00E676', fontWeight: 700 }}>—</span>
          <span>{profile.aboutEyebrow}</span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(34px, 4.5vw, 54px)',
            fontWeight: 800,
            letterSpacing: '-0.025em',
            color: '#FFFFFF',
            marginBottom: '30px',
          }}
        >
          About Mathujan
        </h2>

        <div
          className="about-split-grid"
          style={{
            backgroundColor: '#090E0C',
            border: '1px solid rgba(0, 230, 118, 0.18)',
            borderRadius: '22px',
            padding: '38px',
            display: 'grid',
            gridTemplateColumns: '1.2fr 1fr',
            gap: '36px',
            alignItems: 'center',
          }}
        >
          <div>
            <div className="badge-pill" style={{ marginBottom: '18px' }}>
              {profile.aboutBadge}
            </div>
            <p
              style={{
                fontSize: '17px',
                lineHeight: 1.8,
                color: '#D4DDD8',
                marginBottom: '18px',
              }}
            >
              Results-driven <strong style={{ color: '#FFFFFF' }}>BSc (Hons) Computing &amp; Information Systems undergraduate</strong> at{' '}
              <span style={{ color: '#00E676' }}>Sabaragamuwa University of Sri Lanka</span> focusing on{' '}
              <strong style={{ color: '#FFFFFF' }}>{profile.aboutLeadHighlight}</strong>.
            </p>
            <p
              className="mono"
              style={{
                fontSize: '14px',
                lineHeight: 1.75,
                color: '#8A9992',
              }}
            >
              {profile.aboutDetail}
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#070C0A',
              border: '1px solid rgba(0, 230, 118, 0.15)',
              borderRadius: '16px',
              padding: '26px',
              display: 'flex',
              flexDirection: 'column',
              gap: '15px',
            }}
          >
            <div className="mono" style={{ fontSize: '12px', color: '#00E676', letterSpacing: '0.1em' }}>
              {profile.stackTitle}
            </div>
            {profile.stackItems.map((item, idx) => (
              <div key={idx} style={{ fontSize: '14px', color: '#C2CCC6', lineHeight: 1.6 }}>
                ● <strong style={{ color: '#FFFFFF' }}>{item.label}:</strong> {item.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: 3-COLUMN CORE PILLARS WITH INTEGRATED SKILLS
      ────────────────────────────────────────────────────────────── */}
      <section
        id="pillars"
        className="section-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '80px 40px 100px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Top Minimal Bar */}
        <div
          className="mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '12px',
            color: '#76857F',
            letterSpacing: '0.14em',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
            paddingBottom: '20px',
            marginBottom: '46px',
            flexWrap: 'wrap',
            gap: '10px',
          }}
        >
          <span>{profile.pillarsEyebrow}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#8A9992' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#00E676', display: 'inline-block' }} />
            PORTFOLIO / 2026
          </span>
        </div>

        {/* Section Header */}
        <div style={{ marginBottom: '46px' }}>
          <h2
            style={{
              fontSize: 'clamp(36px, 4.8vw, 60px)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: '#FFFFFF',
              marginBottom: '14px',
            }}
          >
            Core pillars
          </h2>
          <p
            className="mono"
            style={{
              fontSize: '14.5px',
              color: '#8A9992',
              maxWidth: '680px',
              lineHeight: 1.65,
            }}
          >
            {profile.pillarsLead}
          </p>
        </div>

        {/* 3 Equal-Width Pillar Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 340px), 1fr))',
            gap: '24px',
          }}
        >
          {orderedPillars.map((pillar, idx) => {
            const isPrimary = profile.primaryPillar === pillar.id;
            const numLabel = `0${idx + 1}`;
            return (
              <div
                key={pillar.id}
                className="pillar-card"
                style={{
                  backgroundColor: '#090E0C',
                  border: isPrimary
                    ? '1px solid rgba(0, 230, 118, 0.38)'
                    : '1px solid rgba(0, 230, 118, 0.16)',
                  borderRadius: '20px',
                  padding: '34px',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: isPrimary ? '0 14px 40px -18px rgba(0, 230, 118, 0.2)' : 'none',
                }}
              >
                <span className="watermark-num">{numLabel}</span>

                <div style={{ position: 'relative', zIndex: 2 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                      flexWrap: 'wrap',
                      marginBottom: '22px',
                    }}
                  >
                    <div className="badge-pill">{pillar.badge}</div>
                    {isPrimary && (
                      <span
                        className="mono"
                        style={{
                          fontSize: '10px',
                          fontWeight: 800,
                          color: '#060807',
                          backgroundColor: '#00E676',
                          padding: '4px 10px',
                          borderRadius: '9999px',
                          letterSpacing: '0.08em',
                        }}
                      >
                        PRIMARY FOCUS
                      </span>
                    )}
                  </div>

                  <h3
                    style={{
                      fontSize: '26px',
                      fontWeight: 700,
                      color: '#FFFFFF',
                      letterSpacing: '-0.015em',
                      marginBottom: '26px',
                    }}
                  >
                    {pillar.title}
                  </h3>

                  {/* Center Isometric 3D Visual */}
                  <div
                    style={{
                      height: '170px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '15px 0 25px',
                    }}
                  >
                    <PillarIllustration id={pillar.id} />
                  </div>

                  <p
                    className="mono"
                    style={{
                      fontSize: '13.5px',
                      lineHeight: 1.7,
                      color: '#95A49D',
                      marginBottom: '20px',
                    }}
                  >
                    {pillar.description}
                  </p>

                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '26px' }}>
                    {pillar.bullets.map((item, bIdx) => (
                      <li
                        key={bIdx}
                        className="mono"
                        style={{
                          fontSize: '13.5px',
                          lineHeight: 1.6,
                          color: '#C8D4CE',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '10px',
                        }}
                      >
                        <span style={{ color: '#00E676', fontSize: '10px', marginTop: '4px', flexShrink: 0 }}>●</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* INTEGRATED CORE SKILLS */}
                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '20px', position: 'relative', zIndex: 2 }}>
                  <div className="mono" style={{ fontSize: '11px', color: '#00E676', letterSpacing: '0.1em', marginBottom: '12px', fontWeight: 600 }}>
                    CORE SKILL SET
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {pillar.skills.map((skill, sIdx) => (
                      <span key={sIdx} className="core-skill-pill mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: FEATURED CASE STUDIES & PROJECTS (#projects)
      ────────────────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="section-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '60px 40px 100px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ marginBottom: '40px' }}>
          <div
            className="mono"
            style={{
              fontSize: '12px',
              letterSpacing: '0.14em',
              color: '#8A9992',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '14px',
            }}
          >
            <span style={{ color: '#00E676', fontWeight: 700 }}>—</span>
            <span>VERIFIED SYSTEMS · PRODUCTION PORTFOLIO</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '20px',
            }}
          >
            <div>
              <h2
                style={{
                  fontSize: 'clamp(34px, 4.5vw, 56px)',
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  color: '#FFFFFF',
                  marginBottom: '10px',
                }}
              >
                Featured case studies &amp; systems
              </h2>
              <p className="mono" style={{ fontSize: '14.5px', color: '#8A9992', maxWidth: '680px' }}>
                Engineered from problem discovery to code repository with real GitHub codebases and live prototypes.
              </p>
            </div>

            {/* Domain Filter Pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {(
                [
                  { id: 'all', label: `ALL (${projectTabCounts.all})` },
                  { id: 'ai', label: `AI & ML (${projectTabCounts.ai})` },
                  { id: 'data', label: `DATA & BI (${projectTabCounts.data})` },
                  { id: 'software', label: `SOFTWARE (${projectTabCounts.software})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveProjectTab(tab.id)}
                  className="mono"
                  style={{
                    backgroundColor: activeProjectTab === tab.id ? '#00E676' : '#0B120F',
                    color: activeProjectTab === tab.id ? '#060807' : '#95A49D',
                    border: '1px solid ' + (activeProjectTab === tab.id ? '#00E676' : 'rgba(255,255,255,0.1)'),
                    padding: '9px 18px',
                    borderRadius: '9999px',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    letterSpacing: '0.06em',
                    transition: 'all 0.2s',
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 2-Column Showcase Grid with Hover Lift & Motion */}
        <div
          className="showcase-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 480px), 1fr))',
            gap: '28px',
          }}
        >
          {filteredProjects.map((proj) => {
            const summaryText =
              activeProjectTab === 'data' && activeRole === 'overview'
                ? proj.roleSummaries?.de ?? proj.roleSummaries?.bi ?? proj.summary
                : activeProjectTab === 'software' && activeRole === 'overview'
                ? proj.roleSummaries?.se ?? proj.summary
                : activeProjectTab === 'ai' && activeRole === 'overview'
                ? proj.roleSummaries?.ai ?? proj.summary
                : proj.roleSummaries?.[activeRole] ?? proj.summary;

            const metricItems =
              activeProjectTab === 'data' && activeRole === 'overview'
                ? proj.roleMetrics?.bi ?? proj.roleMetrics?.de ?? proj.metrics
                : activeProjectTab === 'software' && activeRole === 'overview'
                ? proj.roleMetrics?.se ?? proj.metrics
                : proj.roleMetrics?.[activeRole] ?? proj.metrics;

            return (
              <div
                key={proj.id}
                className="showcase-card"
                onMouseEnter={() => setIsHoveringInteractive(true)}
                onMouseLeave={() => setIsHoveringInteractive(false)}
                style={{
                  backgroundColor: '#090E0C',
                  border: '1px solid rgba(0, 230, 118, 0.18)',
                  borderRadius: '24px',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Top Half: Architecture & UI Mockup Container */}
                <div
                  style={{
                    backgroundColor: '#070C0A',
                    padding: '28px',
                    borderBottom: '1px solid rgba(0, 230, 118, 0.12)',
                  }}
                >
                  <div
                    className="mono"
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '11px',
                      color: '#8A9992',
                      letterSpacing: '0.12em',
                      marginBottom: '18px',
                      flexWrap: 'wrap',
                      gap: '6px',
                    }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="pulsing-dot" />
                      {proj.tag}
                    </span>
                    <span
                      style={{
                        backgroundColor: '#00E676',
                        color: '#060807',
                        fontWeight: 800,
                        fontSize: '10px',
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {proj.badge}
                    </span>
                  </div>

                  {/* Simulated Architecture Metric Grid */}
                  <div
                    className="project-mockup-inner"
                    style={{
                      backgroundColor: '#0A120E',
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '14px',
                      padding: '18px',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '14px',
                      }}
                    >
                      <div style={{ fontSize: '15px', fontWeight: 700, color: '#FFFFFF' }}>{proj.title}</div>
                      <span className="mono" style={{ fontSize: '11px', color: '#00E676' }}>
                        {proj.date}
                      </span>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                      {metricItems.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          style={{
                            backgroundColor: '#060B08',
                            border: '1px solid rgba(0, 230, 118, 0.12)',
                            borderRadius: '8px',
                            padding: '12px',
                            textAlign: 'center',
                            transition: 'border-color 0.2s',
                          }}
                        >
                          <div className="mono" style={{ fontSize: '9.5px', color: '#8A9992', letterSpacing: '0.08em' }}>
                            {m.label}
                          </div>
                          <div
                            style={{
                              fontSize: '13.5px',
                              fontWeight: 700,
                              color: '#FFFFFF',
                              marginTop: '5px',
                            }}
                          >
                            {m.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Live ETA tracker on RideSync */}
                    {proj.id === 'ridesync' && (
                      <div
                        className="mono"
                        style={{
                          marginTop: '14px',
                          padding: '10px 14px',
                          backgroundColor: '#07100B',
                          borderRadius: '8px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontSize: '11px',
                          border: '1px solid rgba(0, 230, 118, 0.15)',
                          flexWrap: 'wrap',
                          gap: '6px',
                        }}
                      >
                        <span style={{ color: '#95A49D' }}>LIVE ETA SIMULATION: 04:12</span>
                        <span style={{ color: '#00E676' }}>SYNC IN {etaCount}s</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Half: Narrative & Tech Badges */}
                <div
                  style={{
                    padding: '32px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <h3
                      style={{
                        fontSize: '24px',
                        fontWeight: 700,
                        color: '#FFFFFF',
                        letterSpacing: '-0.015em',
                        marginBottom: '6px',
                      }}
                    >
                      {proj.title}
                    </h3>
                    <div className="mono" style={{ fontSize: '12.5px', color: '#00E676', marginBottom: '14px' }}>
                      {proj.subtitle}
                    </div>
                    <p
                      className="mono"
                      style={{
                        fontSize: '13.5px',
                        lineHeight: 1.7,
                        color: '#95A49D',
                        marginBottom: '20px',
                      }}
                    >
                      {summaryText}
                    </p>

                    {/* Tech Tokens */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                      {proj.tech.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="mono"
                          style={{
                            fontSize: '11.5px',
                            padding: '5px 12px',
                            borderRadius: '6px',
                            backgroundColor: '#0D1612',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            color: '#B8C6C0',
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderTop: '1px solid rgba(255, 255, 255, 0.07)',
                      paddingTop: '18px',
                      flexWrap: 'wrap',
                      gap: '10px',
                    }}
                  >
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noreferrer"
                      className="mono"
                      style={{
                        color: '#00E676',
                        fontSize: '13px',
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        textDecoration: 'none',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                      }}
                    >
                      <span>{proj.id === 'zellynx' ? 'VIEW SHOWCASE' : 'VIEW ON GITHUB'}</span>
                      <span className="project-arrow">→</span>
                    </a>
                    <span className="mono" style={{ fontSize: '11px', color: '#76857F', letterSpacing: '0.12em' }}>
                      VERIFIED CODEBASE ↗
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: ACHIEVEMENTS & CERTIFICATIONS (#achievements)
      ────────────────────────────────────────────────────────────── */}
      <section
        id="achievements"
        className="section-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '60px 40px 100px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div
          style={{
            marginBottom: '46px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div>
            <div
              className="mono"
              style={{
                fontSize: '12px',
                letterSpacing: '0.14em',
                color: '#8A9992',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '14px',
              }}
            >
              <span style={{ color: '#00E676', fontWeight: 700 }}>—</span>
              <span>VERIFIED HONORS · COMPETITIONS, CERTIFICATIONS &amp; SIMULATIONS</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(34px, 4.5vw, 56px)',
                fontWeight: 800,
                letterSpacing: '-0.025em',
                color: '#FFFFFF',
              }}
            >
              Honors &amp; verified credentials
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(
              [
                { id: 'all', label: `ALL (${achievementCounts.all})` },
                { id: 'certification', label: `CERTIFICATIONS (${achievementCounts.certification})` },
                { id: 'competition', label: `COMPETITIONS (${achievementCounts.competition})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveAchievementTab(tab.id)}
                className="mono"
                style={{
                  backgroundColor: activeAchievementTab === tab.id ? '#00E676' : '#0B120F',
                  color: activeAchievementTab === tab.id ? '#060807' : '#95A49D',
                  border: '1px solid ' + (activeAchievementTab === tab.id ? '#00E676' : 'rgba(255,255,255,0.1)'),
                  padding: '9px 18px',
                  borderRadius: '9999px',
                  fontSize: '12px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  letterSpacing: '0.06em',
                  transition: 'all 0.2s',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '24px',
          }}
        >
          {filteredAchievements.map((item) => (
            <div
              key={item.id}
              className="showcase-card"
              style={{
                backgroundColor: '#090E0C',
                border: '1px solid rgba(0, 230, 118, 0.18)',
                borderRadius: '20px',
                padding: '30px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '6px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="pulsing-dot" />
                    <span
                      className="mono"
                      style={{
                        fontSize: '12px',
                        fontWeight: 700,
                        color: '#00E676',
                        letterSpacing: '0.08em',
                      }}
                    >
                      {item.status}
                    </span>
                  </div>
                  <span
                    className="mono"
                    style={{
                      fontSize: '10px',
                      color: '#060807',
                      backgroundColor: '#00E676',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      fontWeight: 800,
                    }}
                  >
                    {item.badge}
                  </span>
                </div>

                <div style={{ fontSize: '18px', fontWeight: 700, color: '#FFFFFF', marginBottom: '8px' }}>
                  {item.title}
                </div>
                <div className="mono" style={{ fontSize: '13.5px', color: '#95A49D', lineHeight: 1.65, marginBottom: '20px' }}>
                  {item.sub}
                </div>
              </div>

              {item.link !== '#' ? (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  onMouseEnter={() => setIsHoveringInteractive(true)}
                  onMouseLeave={() => setIsHoveringInteractive(false)}
                  className="mono"
                  style={{
                    color: '#00E676',
                    fontSize: '12.5px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>{item.linkText}</span>
                </a>
              ) : (
                <span className="mono" style={{ fontSize: '12px', color: '#76857F' }}>
                  {item.linkText}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 5: MARQUEE TICKER
      ────────────────────────────────────────────────────────────── */}
      <div
        style={{
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '24px 0',
          backgroundColor: '#070C0A',
        }}
      >
        <div className="marquee-track">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="mono"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '40px',
                paddingRight: '40px',
                fontSize: 'clamp(24px, 3.8vw, 42px)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: 'rgba(255, 255, 255, 0.12)',
                whiteSpace: 'nowrap',
                userSelect: 'none',
              }}
            >
              {profile.marqueeItems.map((text, mIdx) => (
                <React.Fragment key={mIdx}>
                  <span>{text}</span>
                  <span style={{ color: '#00E676' }}>✦</span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 6: CALL TO ACTION & MINIMAL FOOTER (#contact)
      ────────────────────────────────────────────────────────────── */}
      <footer
        id="contact"
        className="section-container"
        style={{
          maxWidth: '1360px',
          margin: '0 auto',
          padding: '100px 40px 60px',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '80px' }}>
          <p
            className="mono"
            style={{
              fontSize: '13px',
              color: '#00E676',
              letterSpacing: '0.16em',
              marginBottom: '18px',
            }}
          >
            — GET IN TOUCH WITH MATHUJAN
          </p>
          <h2
            style={{
              fontSize: 'clamp(36px, 6vw, 84px)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
              color: '#FFFFFF',
              marginBottom: '36px',
            }}
          >
            Let&apos;s build <span style={{ color: '#00E676', textShadow: '0 0 40px rgba(0,230,118,0.3)' }}>{profile.ctaHighlight}</span> systems.
          </h2>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button
              onClick={handleCopyEmail}
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: '#00E676',
                color: '#060807',
                padding: '16px 36px',
                borderRadius: '9999px',
                fontSize: '13.5px',
                fontWeight: 700,
                letterSpacing: '0.08em',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 0 35px rgba(0, 230, 118, 0.4)',
                transition: 'transform 0.2s',
              }}
            >
              {copied ? '✓ EMAIL COPIED (vimalarajahmathujan@gmail.com)' : 'COPY EMAIL ADDRESS'}
            </button>

            <a
              href="mailto:vimalarajahmathujan@gmail.com"
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: '#0A0F0D',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                padding: '16px 32px',
                borderRadius: '9999px',
                fontSize: '13.5px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>SEND DIRECT EMAIL</span>
              <span>✉</span>
            </a>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: '#0A0F0D',
                border: '1px solid rgba(0, 230, 118, 0.3)',
                color: '#00E676',
                padding: '16px 32px',
                borderRadius: '9999px',
                fontSize: '13.5px',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <span>{profile.resumeButtonLabel}</span>
              <span>↓</span>
            </a>
          </div>
        </div>

        {/* Minimal Footer Bar */}
        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: '30px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '20px',
          }}
        >
          <div className="mono" style={{ fontSize: '13px', color: '#8A9992', letterSpacing: '0.06em' }}>
            © 2026 VIMALARAJAH MATHUJAN
          </div>

          <div className="mono" style={{ display: 'flex', gap: '24px', fontSize: '13px', flexWrap: 'wrap' }}>
            <a
              href="https://github.com/Mathujan19"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#B2C0B8', textDecoration: 'none' }}
            >
              GITHUB
            </a>
            <a
              href="https://linkedin.com/in/vimalaraja-mathujan-8a32b026a/"
              target="_blank"
              rel="noreferrer"
              style={{ color: '#B2C0B8', textDecoration: 'none' }}
            >
              LINKEDIN
            </a>
            <a
              href="mailto:vimalarajahmathujan@gmail.com"
              style={{ color: '#B2C0B8', textDecoration: 'none' }}
            >
              EMAIL
            </a>
            <span style={{ color: '#00E676' }}>SRI LANKA [LK]</span>
          </div>
        </div>
      </footer>

      {/* ─────────────────────────────────────────────────────────────
          PARTIAL FLOATING SIDE MENU
      ────────────────────────────────────────────────────────────── */}
      <div
        className={`partial-menu-drawer-wrapper ${menuOpen ? 'is-open' : ''}`}
        style={{
          position: 'fixed',
          right: '0',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 5000,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {/* Pinned Tab Labeled MENU - Hidden on Mobile via .pinned-side-menu-rail */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          onMouseEnter={() => setIsHoveringInteractive(true)}
          onMouseLeave={() => setIsHoveringInteractive(false)}
          className="mono pinned-side-menu-rail"
          style={{
            backgroundColor: '#090E0C',
            border: '1px solid rgba(0, 230, 118, 0.35)',
            borderRight: 'none',
            borderRadius: '12px 0 0 12px',
            color: '#FFFFFF',
            height: 'clamp(200px, 32vh, 310px)',
            width: '34px',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 0',
            boxShadow: '-8px 0 25px rgba(0,0,0,0.6)',
            transition: 'background-color 0.2s, border-color 0.2s',
          }}
        >
          <span className="pulsing-dot" />
          <span
            style={{
              writingMode: 'vertical-rl',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: menuOpen ? '#00E676' : '#FFFFFF',
              transition: 'color 0.2s',
            }}
          >
            MENU
          </span>
          <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(0, 230, 118, 0.5)' }} />
        </button>

        {/* Partial Floating Drawer Panel */}
        <div
          className={`partial-menu-drawer ${menuOpen ? 'is-open' : ''}`}
          style={{
            width: menuOpen ? 'min(310px, calc(100vw - 44px))' : '0px',
            maxHeight: '85vh',
            overflowX: 'hidden',
            overflowY: menuOpen ? 'auto' : 'hidden',
            backgroundColor: 'rgba(8, 13, 11, 0.97)',
            backdropFilter: 'blur(20px)',
            border: menuOpen ? '1px solid rgba(0, 230, 118, 0.35)' : 'none',
            borderRadius: '18px 0 0 18px',
            transition: 'width 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: '-15px 0 40px rgba(0,0,0,0.85), 0 0 30px rgba(0,230,118,0.06)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <div
            style={{
              padding: '22px 22px',
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
            }}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
              }}
            >
              <div
                className="mono"
                style={{
                  fontSize: '12px',
                  fontWeight: 700,
                  color: '#00E676',
                  letterSpacing: '0.14em',
                }}
              >
                NAVIGATION
              </div>
              <button
                onClick={() => setMenuOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#8A9992',
                  cursor: 'pointer',
                  fontSize: '18px',
                  padding: '4px',
                }}
              >
                ✕
              </button>
            </div>

            {/* Navigation Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {menuSections.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="partial-menu-item mono"
                  style={{ fontSize: '12.5px', letterSpacing: '0.08em' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#00E676', fontSize: '11px', fontWeight: 700 }}>{item.num}</span>
                    <span style={{ fontWeight: 600 }}>{item.label}</span>
                  </span>
                  <span style={{ color: '#00E676', fontSize: '13px' }}>→</span>
                </a>
              ))}
            </div>

            {/* Perspective Lens Switcher (Tailor Portfolio View / Shareable ?role= URL) */}
            <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '12px' }}>
              <div
                className="mono"
                style={{
                  fontSize: '10px',
                  color: '#8A9992',
                  letterSpacing: '0.12em',
                  marginBottom: '10px',
                }}
              >
                DISCIPLINE LENS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {roleKeys.map((rKey) => {
                  const isActive = activeRole === rKey;
                  return (
                    <button
                      key={rKey}
                      onClick={() => handleSelectRole(rKey)}
                      className="mono"
                      style={{
                        padding: '6px 10px',
                        borderRadius: '8px',
                        fontSize: '10.5px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        letterSpacing: '0.04em',
                        backgroundColor: isActive ? '#00E676' : '#0A100D',
                        color: isActive ? '#060807' : '#B2C0B8',
                        border: '1px solid ' + (isActive ? '#00E676' : 'rgba(255,255,255,0.1)'),
                        transition: 'all 0.2s',
                      }}
                    >
                      {ROLE_PROFILES[rKey].label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Status Indicator */}
            <div
              className="mono"
              style={{
                fontSize: '10px',
                color: '#76857F',
                letterSpacing: '0.1em',
                textAlign: 'center',
                borderTop: '1px solid rgba(255, 255, 255, 0.05)',
                paddingTop: '8px',
              }}
            >
              SRI LANKA · LK
            </div>
          </div>
        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM-RIGHT GLASS TOAST / FLOATING CONTACT
      ────────────────────────────────────────────────────────────── */}
      {!toastDismissed && (
        <div
          className="floating-contact-toast"
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '28px',
            zIndex: 4000,
            backgroundColor: 'rgba(10, 15, 13, 0.94)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(0, 230, 118, 0.25)',
            borderRadius: '20px',
            padding: '16px 20px',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.75), 0 0 30px rgba(0, 230, 118, 0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '18px' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>Vimalarajah Mathujan</div>
              <div className="mono" style={{ fontSize: '11px', color: '#00E676', fontWeight: 600 }}>
                {profile.toastStatus}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span className="pulsing-dot" />
              <button
                onClick={() => setToastDismissed(true)}
                aria-label="Dismiss contact card"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#76857F',
                  cursor: 'pointer',
                  fontSize: '14px',
                  padding: '2px',
                  lineHeight: 1,
                }}
              >
                ✕
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={handleCopyEmail}
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: '#00E676',
                color: '#060807',
                border: 'none',
                padding: '8px 14px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 800,
                letterSpacing: '0.06em',
                cursor: 'pointer',
                transition: 'transform 0.15s ease',
              }}
            >
              {copied ? '✓ COPIED' : 'COPY EMAIL'}
            </button>

            <a
              href="https://github.com/Mathujan19"
              target="_blank"
              rel="noreferrer"
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: 'transparent',
                color: '#C2CCC6',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                padding: '8px 12px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              GITHUB
            </a>

            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setIsHoveringInteractive(true)}
              onMouseLeave={() => setIsHoveringInteractive(false)}
              className="mono"
              style={{
                backgroundColor: 'transparent',
                color: '#00E676',
                border: '1px solid rgba(0, 230, 118, 0.3)',
                padding: '8px 12px',
                borderRadius: '9999px',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.06em',
                textDecoration: 'none',
                transition: 'all 0.2s',
              }}
            >
              CV PDF
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
