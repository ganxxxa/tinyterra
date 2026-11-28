import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { formatPercentFa } from '../utils/format';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      onComplete();
      return;
    }

    const root = rootRef.current;
    const wordmark = wordmarkRef.current;
    const line = lineRef.current;
    if (!root || !wordmark || !line) {
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.fromTo(
        wordmark,
        { yPercent: 110, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.75, ease: 'power4.out' }
      )
        .to(
          counter,
          {
            val: 100,
            duration: 1.05,
            ease: 'power2.inOut',
            onUpdate: () => setPercent(Math.round(counter.val)),
          },
          '-=0.35'
        )
        .to(
          line,
          {
            scaleX: 1,
            duration: 1.05,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(
          wordmark,
          {
            yPercent: -40,
            opacity: 0,
            duration: 0.4,
            ease: 'power3.in',
          },
          '+=0.08'
        )
        .to(
          root,
          {
            clipPath: 'inset(0% 0% 100% 0%)',
            duration: 0.75,
            ease: 'power4.inOut',
          },
          '-=0.2'
        );
    }, rootRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={rootRef}
      className="preloader"
      role="status"
      aria-label="در حال بارگذاری گالری تینی‌ترا"
    >
      <div className="preloader-top">
        <span>استودیو تراریوم تینی‌ترا</span>
        <span className="font-latin">TEHRAN // LIVING GLASS</span>
      </div>

      <div className="preloader-center">
        <div ref={wordmarkRef} className="preloader-wordmark font-latin">
          TINY TERRA
        </div>
        <div className="preloader-sub">اکوسیستم‌های مینیاتوری در شیشه دست‌ساز</div>
      </div>

      <div className="preloader-bottom">
        <div className="preloader-meta">
          <span className="preloader-counter">{formatPercentFa(percent)}</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--curtain-muted)' }}>
            آماده‌سازی مجموعه
          </span>
        </div>
        <div className="preloader-line-track">
          <div ref={lineRef} className="preloader-line-fill" />
        </div>
      </div>
    </div>
  );
}
