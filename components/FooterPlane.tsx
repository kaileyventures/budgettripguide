'use client';

import { useEffect, useRef } from 'react';

const PATH =
  'M -50 92 C 120 18, 250 188, 430 142 S 720 28, 880 132 S 1090 392, 1250 318';

export default function FooterPlane() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGPathElement>(null);
  const planeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const path = pathRef.current;
    const plane = planeRef.current;
    if (!root || !path || !plane) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let visible = true;
    let start = performance.now();
    const duration = window.innerWidth <= 860 ? 12000 : 17000;

    const place = (progress: number) => {
      const length = path.getTotalLength();
      const point = path.getPointAtLength(progress * length);
      const ahead = path.getPointAtLength(Math.min(length, progress * length + 2));
      const width = root.clientWidth;
      const height = root.clientHeight;
      const x = (point.x / 1200) * width;
      const y = (point.y / 520) * height;
      const angle =
        (Math.atan2(((ahead.y - point.y) / 520) * height, ((ahead.x - point.x) / 1200) * width) *
          180) /
        Math.PI;
      plane.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle}deg)`;
      const offset = String(16 - progress * 100);
      trailRef.current?.setAttribute('stroke-dashoffset', offset);
      glowRef.current?.setAttribute('stroke-dashoffset', offset);
    };

    const tick = (now: number) => {
      if (visible && !document.hidden) {
        place(((now - start) % duration) / duration);
      } else {
        start += 16;
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { rootMargin: '120px' },
    );
    observer.observe(root);

    if (reduced.matches) {
      place(0.88);
    } else {
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="foot-flight" aria-hidden="true">
      <svg viewBox="0 0 1200 520" preserveAspectRatio="none" focusable="false">
        <defs>
          <linearGradient id="foot-trail" x1="0" x2="1">
            <stop offset="0" stopColor="#e9b44c" stopOpacity="0" />
            <stop offset="0.55" stopColor="#e9b44c" stopOpacity="0.28" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path
          ref={glowRef}
          d={PATH}
          pathLength={100}
          className="foot-trail-glow"
          strokeDasharray="16 84"
          strokeDashoffset="16"
        />
        <path
          ref={trailRef}
          d={PATH}
          pathLength={100}
          className="foot-trail-line"
          strokeDasharray="16 84"
          strokeDashoffset="16"
        />
        <path ref={pathRef} d={PATH} className="foot-flight-path" />
      </svg>
      <span ref={planeRef} className="foot-plane">
        ✈
      </span>
    </div>
  );
}
