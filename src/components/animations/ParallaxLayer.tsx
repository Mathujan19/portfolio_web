'use client';

import { useEffect, useRef, ReactNode, useCallback } from 'react';

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number;
  className?: string;
  reverse?: boolean;
}

export default function ParallaxLayer({
  children,
  speed = 0.02,
  className = '',
  reverse = false,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const targetX = useRef(0);
  const targetY = useRef(0);

  const animate = useCallback(() => {
    const lerpFactor = 0.08;
    currentX.current += (targetX.current - currentX.current) * lerpFactor;
    currentY.current += (targetY.current - currentY.current) * lerpFactor;

    if (ref.current) {
      ref.current.style.transform = `translate(${currentX.current}px, ${currentY.current}px)`;
    }

    rafId.current = requestAnimationFrame(animate);
  }, []);

  useEffect(() => {
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (isMobile) return;

    const multiplier = reverse ? -1 : 1;

    const handleMouseMove = (e: MouseEvent) => {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const deltaX = (e.clientX - centerX) * speed * multiplier;
      const deltaY = (e.clientY - centerY) * speed * multiplier;

      targetX.current = deltaX;
      targetY.current = deltaY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [speed, reverse, animate]);

  return (
    <div
      ref={ref}
      className={className}
      style={{ willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
