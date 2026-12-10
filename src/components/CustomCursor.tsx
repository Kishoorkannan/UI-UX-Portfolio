import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGSVGElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [isProjectHover, setIsProjectHover] = useState(false);
  const [isInverted, setIsInverted] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const el = cursorRef.current;
    // Portavia-style smooth spring-like lag
    const xTo = gsap.quickTo(el, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.28, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      if (!isVisible) setIsVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      setIsProjectHover(Boolean(target?.closest('[data-cursor="project"]')));
      setIsInverted(Boolean(target?.closest('[data-cursor="invert"]')));
      setIsHidden(Boolean(target?.closest('[data-cursor="hide"]')));
    };

    const onMouseLeave = () => {
      setIsVisible(false);
      setIsProjectHover(false);
      setIsInverted(false);
      setIsHidden(false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled, isVisible]);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    gsap.to(cursorRef.current, {
      width: isProjectHover ? 64 : 12,
      height: isProjectHover ? 64 : 12,
      backgroundColor: isInverted && !isProjectHover ? '#FFFFFF' : '#111111',
      duration: 0.3,
      ease: 'power3.out',
    });

    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        opacity: isProjectHover ? 1 : 0,
        scale: isProjectHover ? 1 : 0.4,
        duration: 0.22,
        ease: 'power2.out',
      });
    }
  }, [enabled, isProjectHover, isInverted]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-[#111111] ring-1 ring-white/25 shadow-sm"
      style={{
        width: 12,
        height: 12,
        opacity: isVisible && !isHidden ? 1 : 0,
        transition: 'opacity 0.2s ease',
        willChange: 'transform, width, height, background-color',
      }}
    >
      <svg
        ref={arrowRef}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ opacity: 0, transform: 'scale(0.4)' }}
      >
        <path d="M7 17L17 7" />
        <path d="M8 7h9v9" />
      </svg>
    </div>
  );
}
