"use client";

import { useRef, useEffect } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
}

export default function ScrollReveal({ children, delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Check for native scroll-driven animation support
    const supportsScrollTimeline = CSS.supports("animation-timeline", "view()");

    if (supportsScrollTimeline) {
      // Use native CSS scroll-driven animations (handled via class)
      el.classList.add("scroll-reveal-native");
      return;
    }

    // Fallback: IntersectionObserver for browsers without scroll-timeline
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("scroll-reveal-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="scroll-reveal"
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
