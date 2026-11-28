import { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

export interface RouteCurtainHandle {
  run: (onMidpoint: () => void) => void;
}

export const RouteCurtain = forwardRef<RouteCurtainHandle>(function RouteCurtain(_, ref) {
  const curtainRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);

  useImperativeHandle(ref, () => ({
    run(onMidpoint: () => void) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const curtain = curtainRef.current;
      const label = labelRef.current;

      if (reduced || !curtain || !label) {
        onMidpoint();
        return;
      }

      if (busyRef.current) return;
      busyRef.current = true;

      const tl = gsap.timeline({
        onComplete: () => {
          busyRef.current = false;
        },
      });

      tl.set(curtain, { transformOrigin: 'bottom center', scaleY: 0, pointerEvents: 'auto' })
        .set(label, { opacity: 0, y: 14 })
        .to(curtain, {
          scaleY: 1,
          duration: 0.44,
          ease: 'power4.inOut',
        })
        .to(
          label,
          {
            opacity: 1,
            y: 0,
            duration: 0.25,
            ease: 'power2.out',
          },
          '-=0.18'
        )
        .add(() => {
          onMidpoint();
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        })
        .to(label, {
          opacity: 0,
          y: -12,
          duration: 0.2,
          ease: 'power2.in',
        })
        .set(curtain, { transformOrigin: 'top center' })
        .to(curtain, {
          scaleY: 0,
          duration: 0.5,
          ease: 'power4.inOut',
          clearProps: 'pointerEvents',
        });
    },
  }));

  return (
    <div ref={curtainRef} className="route-curtain" aria-hidden="true">
      <div ref={labelRef} className="route-curtain-label font-latin">
        TINY TERRA
      </div>
    </div>
  );
});
