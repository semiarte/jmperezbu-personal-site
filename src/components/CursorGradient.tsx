'use client';

import { useEffect, useRef } from 'react';

export default function CursorGradient() {
  const gradientRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!gradientRef.current) return;

      const x = e.clientX;
      const y = e.clientY;

      gradientRef.current.style.background = `
        radial-gradient(
          circle at ${x}px ${y}px,
          rgba(20, 184, 166, 0.15) 0%,
          rgba(20, 184, 166, 0.08) 20%,
          rgba(2, 132, 199, 0.04) 40%,
          transparent 70%
        )
      `;
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={gradientRef}
      className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-300"
      style={{
        background: 'radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.1), transparent 70%)',
      }}
    />
  );
}
