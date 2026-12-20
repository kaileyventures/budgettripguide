'use client';

import { useEffect, useRef } from 'react';

const INITIAL_PATH =
  'M 70 150 C 300 40, 430 420, 650 300 S 980 90, 1120 360';

type Point = { x: number; y: number };

const rand = (min: number, max: number) => min + Math.random() * (max - min);

// A fresh point anywhere in the footer, far enough from the last one
// that the plane really travels instead of circling one corner.
function randomPoint(from: Point): Point {
  let point: Point = from;
  for (let i = 0; i < 24; i += 1) {
    point = { x: rand(50, 1150), y: rand(45, 475) };
    if (Math.hypot(point.x - from.x, point.y - from.y) > 340) break;
  }
  return point;
}

// Smooth curve through random points (Catmull-Rom turned into beziers),
// so every leg wanders differently across the whole footer.
function makePath(start: Point): { d: string; end: Point } {
  const points: Point[] = [start];
  for (let i = 0; i < 5; i += 1) points.push(randomPoint(points[i]));
  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const prev = points[i - 1] ?? points[i];
    const here = points[i];
    const next = points[i + 1];
    const after = points[i + 2] ?? next;
    const c1x = here.x + (next.x - prev.x) / 6;
    const c1y = here.y + (next.y - prev.y) / 6;
    const c2x = next.x - (after.x - here.x) / 6;
    const c2y = next.y - (after.y - here.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${next.x.toFixed(1)} ${next.y.toFixed(1)}`;
  }
  return { d, end: points[points.length - 1] };
}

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
    let leg = 0;
    let legStart = performance.now();
    let lastNow = legStart;
    let duration = 14000;
    let end: Point = { x: rand(80, 1120), y: rand(70, 450) };
    let angle: number | null = null;

    const newLeg = (now: number) => {
      const next = makePath(end);
      end = next.end;
      path.setAttribute('d', next.d);
      trailRef.current?.setAttribute('d', next.d);
      glowRef.current?.setAttribute('d', next.d);
      const speed = window.innerWidth <= 860 ? 72 : 86;
      duration = Math.min(26000, Math.max(12000, (path.getTotalLength() / speed) * 1000));
      legStart = now;
      leg += 1;
      root.dataset.flightLeg = String(leg);
    };

    const place = (progress: number, dt: number) => {
      const length = path.getTotalLength();
      const at = Math.min(length, progress * length);
      const point = path.getPointAtLength(at);
      const ahead = path.getPointAtLength(Math.min(length, at + 2));
      const width = root.clientWidth;
      const height = root.clientHeight;
      const x = (point.x / 1200) * width;
      const y = (point.y / 520) * height;
      const target =
        (Math.atan2(((ahead.y - point.y) / 520) * height, ((ahead.x - point.x) / 1200) * width) *
          180) /
        Math.PI;
      if (angle === null) {
        angle = target;
      } else {
        let diff = target - angle;
        while (diff > 180) diff -= 360;
        while (diff < -180) diff += 360;
        angle += diff * (1 - Math.exp(-dt / 140));
      }
      plane.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${angle}deg)`;
      const offset = String(9 - progress * 100);
      trailRef.current?.setAttribute('stroke-dashoffset', offset);
      glowRef.current?.setAttribute('stroke-dashoffset', offset);
    };

    const tick = (now: number) => {
      const dt = Math.min(100, now - lastNow);
      lastNow = now;
      if (visible && !document.hidden) {
        let progress = (now - legStart) / duration;
        if (progress >= 1) {
          newLeg(now);
          progress = 0;
        }
        place(progress, dt);
      } else {
        legStart += dt;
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

    newLeg(performance.now());
    if (reduced.matches) {
      place(0.82, 16);
    } else {
      lastNow = performance.now();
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
            <stop offset="0.55" stopColor="#e9b44c" stopOpacity="0.1" />
            <stop offset="1" stopColor="#ffd98a" stopOpacity="0.38" />
          </linearGradient>
        </defs>
        <path
          ref={glowRef}
          d={INITIAL_PATH}
          pathLength={100}
          className="foot-trail-glow"
          strokeDasharray="9 91"
          strokeDashoffset="9"
        />
        <path
          ref={trailRef}
          d={INITIAL_PATH}
          pathLength={100}
          className="foot-trail-line"
          strokeDasharray="9 91"
          strokeDashoffset="9"
        />
        <path ref={pathRef} d={INITIAL_PATH} className="foot-flight-path" />
      </svg>
      <span ref={planeRef} className="foot-plane">
        ✈
      </span>
    </div>
  );
}
