import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WHAT_I_DO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface WhatIDoSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  slotRef: RefObject<HTMLDivElement | null>;
}

export function WhatIDoSection({ sectionRef, slotRef }: WhatIDoSectionProps) {
  const leftColRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [displayIndex, setDisplayIndex] = useState<number>(0);
  const [canHover, setCanHover] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia('(pointer: fine) and (hover: hover)').matches);
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  // Initialize floating hover image card for the 4 accordion items
  useEffect(() => {
    if (!canHover || !previewRef.current) return;

    const el = previewRef.current;
    gsap.set(el, {
      xPercent: 18,
      yPercent: -55,
      autoAlpha: 0,
      scale: 0.78,
      rotate: 4,
    });
    xToRef.current = gsap.quickTo(el, 'x', { duration: 0.34, ease: 'power3.out' });
    yToRef.current = gsap.quickTo(el, 'y', { duration: 0.34, ease: 'power3.out' });

    return () => {
      xToRef.current = null;
      yToRef.current = null;
    };
  }, [canHover]);

  // Dismiss floating preview immediately if the user scrolls away from the accordion list
  useEffect(() => {
    if (!canHover || hoveredIndex === null) return;

    const checkBounds = () => {
      const list = listRef.current;
      const pointer = lastPointerRef.current;
      if (!list || !pointer) {
        setHoveredIndex(null);
        return;
      }
      const rect = list.getBoundingClientRect();
      const inside =
        pointer.x >= rect.left &&
        pointer.x <= rect.right &&
        pointer.y >= rect.top &&
        pointer.y <= rect.bottom;
      if (!inside) {
        setHoveredIndex(null);
      }
    };

    const onBlur = () => setHoveredIndex(null);

    window.addEventListener('scroll', checkBounds, { passive: true });
    window.addEventListener('blur', onBlur);
    return () => {
      window.removeEventListener('scroll', checkBounds);
      window.removeEventListener('blur', onBlur);
    };
  }, [canHover, hoveredIndex]);

  useEffect(() => {
    if (!canHover || !previewRef.current) return;

    const el = previewRef.current;
    gsap.killTweensOf(el, 'opacity,visibility,scale,rotate');

    if (hoveredIndex !== null) {
      gsap.to(el, {
        autoAlpha: 1,
        scale: 1,
        rotate: 6,
        duration: prefersReduced ? 0.01 : 0.28,
        ease: 'power3.out',
      });
    } else {
      gsap.to(el, {
        autoAlpha: 0,
        scale: 0.78,
        rotate: 2,
        duration: prefersReduced ? 0.01 : 0.2,
        ease: 'power2.inOut',
      });
    }
  }, [hoveredIndex, canHover, prefersReduced]);

  // Refresh downstream ScrollTriggers after accordion height finishes expanding/collapsing
  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 420);
    return () => window.clearTimeout(timer);
  }, [openIndex]);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover || !xToRef.current || !yToRef.current) return;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    xToRef.current(e.clientX);
    yToRef.current(e.clientY);
  };

  const handleRowEnter = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    if (!canHover) return;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    if (xToRef.current && yToRef.current) {
      xToRef.current(e.clientX);
      yToRef.current(e.clientY);
    }
    setDisplayIndex(idx);
    setHoveredIndex(idx);
  };

  return (
    <section
      id="what-i-do"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-[1040px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-start gap-10 min-[810px]:grid-cols-[minmax(0,440px)_1fr] min-[810px]:gap-10 lg:grid-cols-[minmax(0,500px)_1fr] lg:gap-14">
        {/* Left Column: Heading + Subtitle + Single-Open Accordion with Hover Preview */}
        <div ref={leftColRef}>
          <h2 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-[#1A1A1A] uppercase sm:text-[52px] md:text-[58px]">
            {WHAT_I_DO_DATA.heading}
          </h2>

          <p className="mt-3 max-w-[440px] text-[15px] leading-[1.55] text-[#666666] sm:text-[16px]">
            {WHAT_I_DO_DATA.subtitle}
          </p>

          <div
            ref={listRef}
            data-cursor="hide"
            onPointerMove={handleListPointerMove}
            onPointerLeave={() => setHoveredIndex(null)}
            className="mt-8"
          >
            {WHAT_I_DO_DATA.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const isHovered = hoveredIndex === idx;

              return (
                <div
                  key={item.id}
                  onPointerEnter={(e) => handleRowEnter(idx, e)}
                  className={`border-b transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen || isHovered ? 'border-[#111111]' : 'border-[#DADADA]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(idx)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen ? 'pb-3' : ''
                    }`}
                  >
                    <span
                      className={`font-display text-[24px] leading-[1.15] font-medium tracking-[-0.01em] uppercase transition-colors duration-300 sm:text-[28px] ${
                        isOpen || isHovered ? 'text-[#000000]' : 'text-[#303030]'
                      }`}
                    >
                      {item.number} {item.title}
                    </span>

                    {/* Portavia chevron: points up when closed, rotates 180deg down when open */}
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? 'rotate-180 text-[#111111]' : 'rotate-0 text-[#303030]'
                      }`}
                    >
                      <path d="m18 15-6-6-6 6" />
                    </svg>
                  </button>

                  {/* Smooth CSS Grid Row Accordion Reveal */}
                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      gridTemplateRows: isOpen ? '1fr' : '0fr',
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <ul className="space-y-2.5 pt-1 pb-5">
                        {item.points.map((point) => (
                          <li
                            key={point}
                            className="flex items-start gap-2.5 text-[14.5px] leading-[1.45] text-[#666666] sm:text-[15.5px]"
                          >
                            <svg
                              width="17"
                              height="17"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-[#111111]"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="9.5"
                                stroke="currentColor"
                                strokeWidth="1.7"
                              />
                              <path
                                d="m8.5 12.2 2.3 2.3 4.7-4.8"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Destination Slot where the flipped Hero -> About Me card docks */}
        <div className="hidden justify-end min-[810px]:flex min-[810px]:pt-12 lg:pt-14">
          <div
            ref={slotRef}
            aria-hidden={!prefersReduced}
            className="w-[250px] shrink-0 overflow-hidden rounded-[20px] lg:w-[320px] xl:w-[345px]"
            style={{ aspectRatio: '11 / 14' }}
          >
            {prefersReduced && (
              <img
                src={WHAT_I_DO_DATA.defaultImage}
                alt={WHAT_I_DO_DATA.defaultAlt}
                className="h-full w-full object-cover grayscale-[18%] contrast-[1.03]"
              />
            )}
          </div>
        </div>

        {/* Mobile Static Studio Card (< 810px) */}
        <div
          className="mx-auto w-[260px] overflow-hidden rounded-[20px] bg-[#EAEAEA] shadow-[0_12px_32px_rgba(0,0,0,0.06)] sm:w-[290px] min-[810px]:hidden"
          style={{ aspectRatio: '11 / 14' }}
        >
          <img
            src={WHAT_I_DO_DATA.defaultImage}
            alt={WHAT_I_DO_DATA.defaultAlt}
            loading="lazy"
            className="h-full w-full object-cover grayscale-[18%] contrast-[1.03]"
          />
        </div>
      </div>

      {/* Portavia Floating Tilted Hover Preview over Accordion Items (Desktop Pointer) */}
      {canHover && (
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none fixed top-0 left-0 z-40 overflow-hidden rounded-[12px] bg-white p-1 shadow-[0_18px_40px_rgba(0,0,0,0.2)] ring-1 ring-black/10"
          style={{
            width: 176,
            aspectRatio: '16 / 10',
            opacity: 0,
            visibility: 'hidden',
            willChange: 'transform, opacity',
          }}
        >
          <div className="relative h-full w-full overflow-hidden rounded-[9px] bg-white">
            {WHAT_I_DO_DATA.items.map((item, idx) => (
              <img
                key={item.id}
                src={item.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover grayscale-[18%] contrast-[1.04] transition-opacity duration-200 ease-out"
                style={{ opacity: displayIndex === idx ? 1 : 0 }}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
