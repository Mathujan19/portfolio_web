'use client';

import React, { useState, useEffect } from 'react';

export default function Portfolio() {
  const [time, setTime] = useState<string>('22:00:56');
  const [mounted, setMounted] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [toastDismissed, setToastDismissed] = useState<boolean>(false);
  const [activeProjectTab, setActiveProjectTab] = useState<'all' | 'ai' | 'agent' | 'fullstack'>('all');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [cursorTrailing, setCursorTrailing] = useState({ x: -100, y: -100 });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState<boolean>(false);
  const [etaCount, setEtaCount] = useState<number>(12);

  // Live Sri Lanka Clock (Colombo Timezone)
  useEffect(() => {
    setMounted(true);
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
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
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

  // Section links for the partial floating menu
  const menuSections = [
    { label: 'ABOUT', href: '#about', num: '01' },
    { label: 'CORE PILLARS', href: '#pillars', num: '02' },
    { label: 'FEATURED PROJECTS', href: '#projects', num: '03' },
    { label: 'HONORS & CERTS', href: '#achievements', num: '04' },
    { label: 'GET IN TOUCH', href: '#contact', num: '05' },
  ];

  const projects = [
    {
      id: 'nexcareer',
      category: 'agent',
      tag: 'FLAGSHIP · SUPERVISED MULTI-AGENT',
      title: 'NexCareer AI',
      subtitle: 'AI-Powered Career Management & Workflow Platform',
      status: 'IN PROGRESS',
      date: '2026',
      tech: ['LangGraph', 'Gemma AI', 'React', 'TypeScript', 'NestJS', 'PostgreSQL', 'Docker', 'AWS S3'],
      summary:
        'Designed a supervised multi-agent AI system using LangGraph and Gemma to orchestrate job searches, skill-gap analysis, evidence-based profile building, and ATS CV generation with human-in-the-loop validation.',
      metrics: [
        { label: 'AGENT ENGINE', val: 'LangGraph' },
        { label: 'LLM CORE', val: 'Gemma AI' },
        { label: 'BACKEND', val: 'NestJS' },
      ],
      github: 'https://github.com/Mathujan19/NexCareer_AI',
      badge: 'MULTI-AGENT',
    },
    {
      id: 'telcomfix',
      category: 'ai',
      tag: 'ENTERPRISE · NOC AUTOMATION & RAG',
      title: 'TelcomFix',
      subtitle: 'AI-Powered Telecom Network Operations & Field Service Platform',
      status: 'COMPLETED',
      date: '09/2026',
      tech: ['Gemini AI', 'RAG Chatbot', 'Leaflet GIS', 'React.js', 'React Native (Expo)', 'Firebase'],
      summary:
        'Built full-stack NOC dashboards with live cellular tower mapping, real-time alarm monitoring, and dispatch management. Integrated Gemini AI with RAG for intelligent ticket resolution and automated troubleshooting.',
      metrics: [
        { label: 'MAPPING', val: 'Leaflet GIS' },
        { label: 'AI RAG', val: 'Gemini API' },
        { label: 'MOBILE', val: 'React Native' },
      ],
      github: 'https://github.com/Mathujan19/Telcom-Fix-',
      badge: 'RAG SYSTEM',
    },
    {
      id: 'ridesync',
      category: 'fullstack',
      tag: 'CAPSTONE · SMART MOBILITY',
      title: 'RideSync',
      subtitle: 'AI-Enhanced Urban Ride Coordination & Commute Portal',
      status: 'CAPSTONE',
      date: '08/2026',
      tech: ['Gemini Assistant', 'Socket.io', 'Google Maps API', 'Next.js', 'Node.js', 'Express', 'Firestore'],
      summary:
        'Integrated Google Gemini API to build an automated conversational assistant for route query handling. Developed route-matching logic, cost-splitting, real-time group chat via Socket.io, and live map coordination.',
      metrics: [
        { label: 'COMMUNICATION', val: 'Socket.io' },
        { label: 'ASSISTANT', val: 'Gemini AI' },
        { label: 'PERSISTENCE', val: 'Firestore' },
      ],
      github: 'https://github.com/Rishikesan05/RideSync-App-Development',
      badge: 'LIVE DEMO',
    },
    {
      id: 'diasaver',
      category: 'ai',
      tag: 'HEALTHCARE · CLINICAL ML PIPELINE',
      title: 'DiaSaver',
      subtitle: 'AI-Powered Multi-Language Diabetes Risk Prediction Web App',
      status: 'COMPLETED',
      date: '04/2025',
      tech: ['Scikit-Learn', 'joblib', 'Flask REST API', 'Python', 'Pandas', 'React', 'Trilingual (EN/SI/TA)'],
      summary:
        'Trained and serialized supervised clinical classification models using scikit-learn and joblib. Built a low-latency Flask REST API with a React UI featuring dynamic risk scoring and trilingual support (English, Sinhala, Tamil).',
      metrics: [
        { label: 'ALGORITHM', val: 'Scikit-Learn' },
        { label: 'INFERENCE API', val: 'Flask REST' },
        { label: 'LOCALIZATION', val: 'EN / SI / TA' },
      ],
      github: 'https://github.com/MayooriEkanthan/DiaSaver',
      badge: 'CLINICAL ML',
    },
    {
      id: 'zellynx',
      category: 'fullstack',
      tag: 'COMMERCE · P2P MARKETPLACE',
      title: 'Zellynx',
      subtitle: 'Community Social Commerce Platform & Real-Time Trade Engine',
      status: 'AWARDED',
      date: '12/2025',
      tech: ['Real-Time DB', 'P2P Trading', 'React', 'Node.js', 'Firebase Auth', 'REST API'],
      summary:
        'Developed a peer-to-peer social commerce platform facilitating hyperlocal trade coordination and real-time listing updates. Selected as Finalist in the Lead Spring Undergraduate Entrepreneurship Pitching Competition.',
      metrics: [
        { label: 'ENGINE', val: 'Realtime DB' },
        { label: 'AWARD', val: 'Finalist' },
        { label: 'ARCHITECTURE', val: 'Full-Stack' },
      ],
      github: 'https://www.linkedin.com/posts/vimalaraja-mathujan-8a32b026a_leadspring-zellynx-finalists-activity-7407657987630141440--qbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
      badge: 'AWARD WINNING',
    },
  ];

  const filteredProjects = activeProjectTab === 'all'
    ? projects
    : projects.filter((p) => p.category === activeProjectTab);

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

        /* Rich Hover Motion on Project Cards */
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
          justifyContent: space-between;
          padding: 13px 18px;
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
            max-width: 340px !important;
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
            max-width: 340px !important;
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
          NAVBAR: EXACT FROM IMAGE 2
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
              AI & ML Engineer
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

        {/* Right: Theme Toggle & Pill MENU Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onMouseEnter={() => setIsHoveringInteractive(true)}
            onMouseLeave={() => setIsHoveringInteractive(false)}
            aria-label="Theme indicator"
            style={{
              background: 'none',
              border: 'none',
              color: '#8A9992',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              padding: '6px',
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
          </button>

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
          {/* Hero Left (60% width) */}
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
              <span>AI & ML SYSTEMS · FULL-STACK & AGENTIC · AVAILABLE FOR ROLES</span>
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
              AI & ML Engineer · Sri Lanka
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
              <span>Looking for Internship & Available for Full-Time AI/ML Roles.</span>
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
                Connecting intelligent models and scalable systems,
                <br />
                one architecture at a time.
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

          {/* Hero Right (40% width): Tilted Card with 3D Wireframe Torus & Hello Badge */}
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
                <span>NEURAL / STRUCTURE</span>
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
                      Intelligence, engineered.
                    </h4>
                    <div className="mono" style={{ fontSize: '11px', color: '#8A9992', letterSpacing: '0.12em' }}>
                      FROM MODEL TO PRODUCTION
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
          <span>PROFILE & PHILOSOPHY · INVENTIVE ENGINEERING</span>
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
              UNDERGRADUATE & AI INVENTOR
            </div>
            <p
              style={{
                fontSize: '17px',
                lineHeight: 1.8,
                color: '#D4DDD8',
                marginBottom: '18px',
              }}
            >
              Inventive and results-driven <strong style={{ color: '#FFFFFF' }}>BSc (Hons) Information Systems undergraduate</strong> at{' '}
              <span style={{ color: '#00E676' }}>Sabaragamuwa University of Sri Lanka</span> with deep focus on{' '}
              <strong style={{ color: '#FFFFFF' }}>Artificial Intelligence, Machine Learning, and Intelligent System Design</strong>.
            </p>
            <p
              className="mono"
              style={{
                fontSize: '14px',
                lineHeight: 1.75,
                color: '#8A9992',
              }}
            >
              Passionate about identifying real-world bottlenecks and engineering AI-powered solutions that create measurable impact. Experienced in building full-stack platforms with React, TypeScript, Python, NestJS, and Firebase, paired with advanced Retrieval-Augmented Generation (RAG) and LangGraph multi-agent orchestration.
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
              gap: '16px',
            }}
          >
            <div className="mono" style={{ fontSize: '12px', color: '#00E676', letterSpacing: '0.1em' }}>
              ENGINEERING PILLARS SUMMARY
            </div>
            <div style={{ fontSize: '14.5px', color: '#C2CCC6', lineHeight: 1.65 }}>
              ● <strong style={{ color: '#FFFFFF' }}>AI & ML:</strong> Supervised classification, scikit-learn, joblib serialization, Gemini API & Gemma models.
            </div>
            <div style={{ fontSize: '14.5px', color: '#C2CCC6', lineHeight: 1.65 }}>
              ● <strong style={{ color: '#FFFFFF' }}>Agentic & RAG:</strong> LangGraph multi-agent systems, human-in-the-loop validation, automated document workflows.
            </div>
            <div style={{ fontSize: '14.5px', color: '#C2CCC6', lineHeight: 1.65 }}>
              ● <strong style={{ color: '#FFFFFF' }}>Full-Stack:</strong> React, Next.js, React Native (Expo), NestJS, Docker, PostgreSQL, Socket.io, Leaflet GIS.
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: 3-COLUMN CORE PILLARS WITH INTEGRATED SKILLS
          (Animated building blocks, skills inside core sets)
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
          <span>FOCUSED ON INTELLIGENCE. BUILT FOR SCALE.</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#8A9992' }}>
            <span style={{ width: '6px', height: '6px', backgroundColor: '#00E676', display: 'inline-block' }} />
            PORTFOLIO / 2026
          </span>
        </div>

        {/* Section Header (Matching Image 1) */}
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
            Three interconnected disciplines powering predictive ML models, autonomous multi-agent pipelines, and cloud production platforms.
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
          {/* ── CARD 01: AI & ML Engineering ── */}
          <div
            className="pillar-card"
            style={{
              backgroundColor: '#090E0C',
              border: '1px solid rgba(0, 230, 118, 0.16)',
              borderRadius: '20px',
              padding: '34px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span className="watermark-num">01</span>

            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="badge-pill" style={{ marginBottom: '22px' }}>
                LLM · RAG · PREDICTIVE ML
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
                AI & ML Engineering
              </h3>

              {/* Center Isometric 3D Visual: Animated Layered Neural Planes */}
              <div
                style={{
                  height: '170px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '15px 0 25px',
                }}
              >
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
                Specialized in supervised classification, low-latency serialization (joblib), and clinical predictive modeling.
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '26px' }}>
                {[
                  'Scikit-Learn supervised models for diagnostic risk prediction and clinical feature engineering.',
                  'Retrieval-Augmented Generation (RAG) pipelines integrating Google Gemini API and Gemma models.',
                ].map((item, idx) => (
                  <li
                    key={idx}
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
                {[
                  'Supervised Learning',
                  'Scikit-Learn',
                  'Predictive Modeling',
                  'joblib Serialization',
                  'Hugging Face',
                  'Gemini API',
                  'Gemma AI',
                  'Model Tuning',
                ].map((skill, sIdx) => (
                  <span key={sIdx} className="core-skill-pill mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── CARD 02: Agentic & RAG Systems ── */}
          <div
            className="pillar-card"
            style={{
              backgroundColor: '#090E0C',
              border: '1px solid rgba(0, 230, 118, 0.16)',
              borderRadius: '20px',
              padding: '34px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span className="watermark-num">02</span>

            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="badge-pill" style={{ marginBottom: '22px' }}>
                LANGGRAPH · MULTI-AGENT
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
                Agentic & RAG Systems
              </h3>

              {/* Center Isometric 3D Visual: Animated Cube Matrix */}
              <div
                style={{
                  height: '170px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '15px 0 25px',
                }}
              >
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

                  {/* Pulsing Animated Core Emerald Cube */}
                  <g className="anim-core-cube">
                    <polygon points="0,-18 30,0 0,18 -30,0" fill="#00E676" stroke="#00E676" strokeWidth="1.5" />
                    <polygon points="-30,0 0,18 0,46 -30,28" fill="#00A854" stroke="#00E676" strokeWidth="1.5" />
                    <polygon points="30,0 0,18 0,46 30,28" fill="#007E3F" stroke="#00E676" strokeWidth="1.5" />
                  </g>
                </svg>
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
                Orchestrating autonomous agents with state machines, document parsing, and human-in-the-loop validation.
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '26px' }}>
                {[
                  'LangGraph multi-agent architecture for automated job searches, skill-gap analysis, and CV generation.',
                  'Human-in-the-loop workflows ensuring critical agent decisions and drafts require verified user approvals.',
                ].map((item, idx) => (
                  <li
                    key={idx}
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
                {[
                  'LangGraph Multi-Agent',
                  'RAG Architectures',
                  'State Machines',
                  'Human-in-the-Loop',
                  'Prompt Engineering',
                  'Ticket Automation',
                  'Workflow Orchestration',
                ].map((skill, sIdx) => (
                  <span key={sIdx} className="core-skill-pill mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* ── CARD 03: Full-Stack & Cloud Platforms ── */}
          <div
            className="pillar-card"
            style={{
              backgroundColor: '#090E0C',
              border: '1px solid rgba(0, 230, 118, 0.16)',
              borderRadius: '20px',
              padding: '34px',
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <span className="watermark-num">03</span>

            <div style={{ position: 'relative', zIndex: 2 }}>
              <div className="badge-pill" style={{ marginBottom: '22px' }}>
                REACT · NESTJS · DOCKER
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
                Full-Stack & Cloud Platforms
              </h3>

              {/* Center Isometric 3D Visual: Animated Stepped Blocks */}
              <div
                style={{
                  height: '170px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '15px 0 25px',
                }}
              >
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

                  {/* Highlighted Animated Emerald Block */}
                  <g className="anim-pyramid-center">
                    <polygon points="0,-18 30,0 0,18 -30,0" fill="#00E676" stroke="#00E676" strokeWidth="1.6" />
                    <polygon points="-30,0 0,18 0,44 -30,26" fill="#00A854" stroke="#00E676" strokeWidth="1.6" />
                    <polygon points="30,0 0,18 0,44 30,26" fill="#007E3F" stroke="#00E676" strokeWidth="1.6" />
                  </g>
                </svg>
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
                Production-ready web & mobile architectures with microservices, geospatial GIS mapping, and cloud deployment.
              </p>

              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '26px' }}>
                {[
                  'Next.js, React, and React Native (Expo) for unified cross-platform user interfaces.',
                  'NestJS, Node.js, and Flask backend APIs backed by PostgreSQL, Docker, and AWS S3 storage.',
                ].map((item, idx) => (
                  <li
                    key={idx}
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
                {[
                  'React',
                  'Next.js',
                  'React Native (Expo)',
                  'NestJS',
                  'Docker',
                  'PostgreSQL',
                  'Firebase',
                  'AWS S3',
                  'Socket.io',
                  'Leaflet GIS',
                  'Python',
                  'TypeScript',
                ].map((skill, sIdx) => (
                  <span key={sIdx} className="core-skill-pill mono">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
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
                Featured case studies & systems
              </h2>
              <p className="mono" style={{ fontSize: '14.5px', color: '#8A9992', maxWidth: '680px' }}>
                Engineered from problem discovery to code repository with real GitHub codebases and live prototypes.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {(
                [
                  { id: 'all', label: 'ALL (5)' },
                  { id: 'agent', label: 'AGENTIC AI' },
                  { id: 'ai', label: 'PREDICTIVE ML' },
                  { id: 'fullstack', label: 'FULL-STACK' },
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
          {filteredProjects.map((proj) => (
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
                    {proj.metrics.map((m, mIdx) => (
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
                    {proj.summary}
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
                    <span>VIEW ON GITHUB</span>
                    <span className="project-arrow">→</span>
                  </a>
                  <span className="mono" style={{ fontSize: '11px', color: '#76857F', letterSpacing: '0.12em' }}>
                    VERIFIED CODEBASE ↗
                  </span>
                </div>
              </div>
            </div>
          ))}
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
        <div style={{ marginBottom: '46px' }}>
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
            <span>VERIFIED HONORS · COMPETITIONS & SIMULATIONS</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(34px, 4.5vw, 56px)',
              fontWeight: 800,
              letterSpacing: '-0.025em',
              color: '#FFFFFF',
            }}
          >
            Honors & verified credentials
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
            gap: '24px',
          }}
        >
          {[
            {
              status: 'TOP 25 QUARTERFINALIST',
              title: 'IEEE Innovation Nation Sri Lanka (INSL) 2026',
              badge: 'IN PROGRESS',
              sub: 'Selected among Top 25 teams across all 4 zones (Team CREONYX, Faculty of Computing, SUSL in collaboration with IEEE Student Branch) advancing from the National Idea Stage.',
              link: 'https://www.linkedin.com/posts/renujaan_ieeeinnovationnation-ieeeyp-innovationnationsrilanka2026-activity-7495456986046705664-ZRkb?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
              linkText: 'VERIFY ANNOUNCEMENT →',
            },
            {
              status: 'FINALIST',
              title: 'CodeArena26 Hackathon (IET On Campus KDU)',
              badge: 'TOP 11 TEAMS',
              sub: 'Selected among the top 11 teams to compete in an intensive 36-hour hackathon, designing, building, and pitching an innovative software prototype at Dialog Axiata PLC HQ.',
              link: '#',
              linkText: 'DIALOG AXIATA PLC HQ',
            },
            {
              status: 'FINALIST',
              title: 'Lead Spring Undergraduate Entrepreneurship Pitching',
              badge: 'TOP FINALIST',
              sub: 'Selected as a top undergraduate finalist pitching Zellynx community social commerce platform before an executive panel.',
              link: 'https://www.linkedin.com/posts/vimalaraja-mathujan-8a32b026a_leadspring-zellynx-finalists-activity-7407657987630141440--qbu?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEHlN_sBjGZgcke_U1wwE_PRID5kjancpjo',
              linkText: 'VERIFY PITCH ON LINKEDIN →',
            },
            {
              status: 'CERTIFIED CREDENTIAL',
              title: 'BCG GenAI Job Simulation on Forage',
              badge: 'FINANCIAL CHATBOT',
              sub: 'Completed BCG GenAI Consulting simulation by developing an AI-powered financial chatbot using Python (pandas), interpreting 10-K/10-Q SEC filings with rule-based logic.',
              link: 'https://www.theforage.com/completion-certificates/SKZxezskWgmFjRvj9/gabev3vXhuACr48eb_SKZxezskWgmFjRvj9_6a9f72441c45172ff2087c25_1789411428853_completion_certificate.pdf',
              linkText: 'VIEW CERTIFICATE PDF ↗',
            },
            {
              status: 'CERTIFIED CREDENTIAL',
              title: 'Forage Academy - Data Labeling Job Simulation',
              badge: 'DATA PRIVACY',
              sub: 'Developed practical skills in data labeling, privacy protocols, rigorous documentation, and analytical thinking across production datasets.',
              link: 'https://www.theforage.com/completion-certificates/HgpPSsyQpzob6HEh9/Fnbjyox4Y4SciuEGF_HgpPSsyQpzob6HEh9_6a9f72441c45172ff2087c25_1788853734218_completion_certificate.pdf',
              linkText: 'VIEW CERTIFICATE PDF ↗',
            },
          ].map((item, idx) => (
            <div
              key={idx}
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
          SECTION 5: MARQUEE TICKER (CLEANED)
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
              <span>BUILDING INTELLIGENT SYSTEMS</span>
              <span style={{ color: '#00E676' }}>✦</span>
              <span>MULTI-AGENT ARCHITECTURES</span>
              <span style={{ color: '#00E676' }}>✦</span>
              <span>RAG & PREDICTIVE HEALTHCARE</span>
              <span style={{ color: '#00E676' }}>✦</span>
              <span>FULL-STACK SCALABILITY</span>
              <span style={{ color: '#00E676' }}>✦</span>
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
            Let&apos;s build <span style={{ color: '#00E676', textShadow: '0 0 40px rgba(0,230,118,0.3)' }}>intelligent</span> systems.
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
              href="/Vimalarajah_Mathujan_CV.pdf"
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
              <span>DOWNLOAD RESUME (PDF)</span>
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
          PARTIAL FLOATING SIDE MENU (AS IN IMAGE 2)
          (Desktop: 1/3-height rail; Mobile: modal card with touch backdrop)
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
          {/* Top Pulsing Dot */}
          <span className="pulsing-dot" />

          {/* Centered Vertical Text MENU */}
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

          {/* Bottom subtle indicator line */}
          <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(0, 230, 118, 0.5)' }} />
        </button>

        {/* Partial Floating Drawer Panel (Desktop: slides from right; Mobile: clean centered modal) */}
        <div
          className={`partial-menu-drawer ${menuOpen ? 'is-open' : ''}`}
          style={{
            width: menuOpen ? '290px' : '0px',
            height: 'clamp(270px, 35vh, 350px)',
            overflow: 'hidden',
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
              padding: '22px 24px',
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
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

            {/* Navigation Sections Only (Clean & Minimal) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {menuSections.map((item, idx) => (
                <a
                  key={idx}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="partial-menu-item mono"
                  style={{ fontSize: '13px', letterSpacing: '0.08em' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#00E676', fontSize: '11px', fontWeight: 700 }}>{item.num}</span>
                    <span style={{ fontWeight: 600 }}>{item.label}</span>
                  </span>
                  <span style={{ color: '#00E676', fontSize: '13px' }}>→</span>
                </a>
              ))}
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
          (With close button for mobile convenience)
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
                Looking for Internship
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
              GITHUB / CV
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
