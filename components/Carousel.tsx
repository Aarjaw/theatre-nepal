'use client';
import { useState, useEffect, useRef, ReactNode } from 'react';

interface CarouselProps {
  children: ReactNode[];
  visibleCount?: number;
}

export default function Carousel({ children, visibleCount = 4 }: CarouselProps) {
  const [cur, setCur] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const total = Math.max(0, children.length - visibleCount);

  function cardW() {
    if (!trackRef.current) return 0;
    const card = trackRef.current.children[0] as HTMLElement;
    if (!card) return 0;
    const gap = parseInt(getComputedStyle(trackRef.current).gap || '16') || 16;
    return card.offsetWidth + gap;
  }

  function goTo(i: number) {
    const next = Math.max(0, Math.min(i, total));
    setCur(next);
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(-${next * cardW()}px)`;
    }
  }

  function startTimer() {
    timerRef.current = setInterval(() => {
      setCur(c => {
        const next = c >= total ? 0 : c + 1;
        if (trackRef.current) {
          trackRef.current.style.transform = `translateX(-${next * cardW()}px)`;
        }
        return next;
      });
    }, 4500);
  }

  function clearTimer() {
    if (timerRef.current) clearInterval(timerRef.current);
  }

  useEffect(() => {
    startTimer();
    return clearTimer;
  }, [total]);

  const dots = Array.from({ length: total + 1 }, (_, i) => i);

  return (
    <div>
      <div className="car-wrap" onMouseEnter={clearTimer} onMouseLeave={startTimer}>
        <div className="car-track" ref={trackRef} style={{ display: 'flex', gap: '1rem', transition: 'transform .5s cubic-bezier(.4,0,.2,1)' }}>
          {children}
        </div>
      </div>
      <div className="car-controls">
        <button className="car-btn" onClick={() => goTo(cur - 1)}>&#8592;</button>
        <div className="dots">
          {dots.map(i => (
            <div key={i} className={`dot${cur === i ? ' on' : ''}`} onClick={() => goTo(i)} />
          ))}
        </div>
        <button className="car-btn" onClick={() => goTo(cur + 1)}>&#8594;</button>
      </div>
    </div>
  );
}
