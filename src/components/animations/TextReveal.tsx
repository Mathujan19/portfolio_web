'use client';

import { useEffect, useRef, useState, createElement } from 'react';

interface TextRevealProps {
  text: string;
  element?: 'h1' | 'h2' | 'p';
  className?: string;
  stagger?: number;
  charAnimation?: boolean;
}

export default function TextReveal({
  text,
  element = 'p',
  className = '',
  stagger = 0.05,
  charAnimation = false,
}: TextRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    observer.observe(el);

    return () => {
      observer.unobserve(el);
    };
  }, []);

  const words = text.split(' ');

  const renderContent = () => {
    if (charAnimation) {
      let charIndex = 0;
      return words.map((word, wordIdx) => (
        <span key={wordIdx} style={{ display: 'inline-block', whiteSpace: 'pre' }}>
          {word.split('').map((char) => {
            const idx = charIndex++;
            return (
              <span
                key={idx}
                style={{
                  display: 'inline-block',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
                  transition: `opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s`,
                  willChange: 'opacity, transform',
                }}
              >
                {char}
              </span>
            );
          })}
          {wordIdx < words.length - 1 && (
            <span style={{ display: 'inline-block' }}>&nbsp;</span>
          )}
        </span>
      ));
    }

    return words.map((word, idx) => (
      <span
        key={idx}
        style={{
          display: 'inline-block',
          overflow: 'hidden',
          verticalAlign: 'top',
          paddingBottom: '0.1em',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(110%)',
            transition: `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${idx * stagger}s`,
            willChange: 'opacity, transform',
          }}
        >
          {word}
        </span>
        {idx < words.length - 1 && (
          <span style={{ display: 'inline-block' }}>&nbsp;</span>
        )}
      </span>
    ));
  };

  return createElement(
    element,
    {
      ref: containerRef,
      className,
      style: { overflow: 'hidden' },
    },
    renderContent()
  );
}
