import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const noReducedMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    const el = cursorRef.current;

    if (!canHover || !noReducedMotion || !el) return;

    const xTo = gsap.quickTo(el, 'left', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'top', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      el.classList.add('is-visible');
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const viewTrigger = target?.closest('[data-cursor="view"]');
      el.classList.toggle('is-view', Boolean(viewTrigger));
    };

    const onLeave = () => {
      el.classList.remove('is-visible', 'is-view');
    };

    window.addEventListener('pointermove', onMove);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <div ref={cursorRef} className="custom-cursor" aria-hidden="true">
      <div className="custom-cursor-inner">
        <span className="custom-cursor-label">مشاهده</span>
      </div>
    </div>
  );
}
