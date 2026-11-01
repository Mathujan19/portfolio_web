'use client';

import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const duration = 2000;
    const startTime = performance.now();
    let rafId: number;

    const updateProgress = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const rawProgress = Math.min(elapsed / duration, 1);
      // Ease out cubic for smooth deceleration
      const easedProgress = 1 - Math.pow(1 - rawProgress, 3);
      setProgress(Math.round(easedProgress * 100));

      if (rawProgress < 1) {
        rafId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        setTimeout(() => {
          setIsComplete(true);
        }, 200);
      }
    };

    rafId = requestAnimationFrame(updateProgress);

    return () => cancelAnimationFrame(rafId);
  }, []);

  useEffect(() => {
    if (isComplete) {
      const hideTimer = setTimeout(() => {
        setIsHidden(true);
      }, 800);
      return () => clearTimeout(hideTimer);
    }
  }, [isComplete]);

  if (isHidden) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 100000,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0A0A0A',
        transform: isComplete ? 'translateY(-100%)' : 'translateY(0)',
        transition: isComplete
          ? 'transform 0.8s cubic-bezier(0.76, 0, 0.24, 1)'
          : 'none',
        willChange: 'transform',
      }}
    >
      {/* Monogram */}
      <div
        style={{
          marginBottom: '48px',
          opacity: progress > 5 ? 1 : 0,
          transform: progress > 5 ? 'scale(1)' : 'scale(0.8)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <svg
          width="80"
          height="80"
          viewBox="0 0 80 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* V */}
          <path
            d="M10 16L26 64L42 16"
            stroke="#00E676"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 130,
              strokeDashoffset: progress > 10 ? 0 : 130,
              transition: 'stroke-dashoffset 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
          {/* M */}
          <path
            d="M38 64V16L52 48L66 16V64"
            stroke="#00E676"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: 160,
              strokeDashoffset: progress > 20 ? 0 : 160,
              transition: 'stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
            }}
          />
        </svg>
      </div>

      {/* Loading bar container */}
      <div
        style={{
          width: '200px',
          height: '2px',
          backgroundColor: 'rgba(255, 255, 255, 0.08)',
          borderRadius: '1px',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: '100%',
            backgroundColor: '#00E676',
            borderRadius: '1px',
            transition: 'width 0.1s linear',
            boxShadow: '0 0 10px rgba(0, 230, 118, 0.4)',
          }}
        />
      </div>

      {/* Percentage */}
      <div
        style={{
          marginTop: '16px',
          fontFamily: "'SF Mono', 'Fira Code', 'Fira Mono', monospace",
          fontSize: '12px',
          color: 'rgba(255, 255, 255, 0.4)',
          letterSpacing: '0.1em',
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {progress}%
      </div>
    </div>
  );
}
