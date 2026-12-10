import { useEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portraitImg from '../assets/portrait.webp';
import { HERO_DATA, WHAT_I_DO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  aboutSectionRef: RefObject<HTMLElement | null>;
  aboutSlotRef: RefObject<HTMLDivElement | null>;
  whatIDoSectionRef: RefObject<HTMLElement | null>;
  whatIDoSlotRef: RefObject<HTMLDivElement | null>;
}

export function HeroSection({
  aboutSectionRef,
  aboutSlotRef,
  whatIDoSectionRef,
  whatIDoSlotRef,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const heroSlotRef = useRef<HTMLDivElement>(null);
  const portraitEntranceRef = useRef<HTMLDivElement>(null);
  const leg1PosRef = useRef<HTMLDivElement>(null);
  const leg2PosRef = useRef<HTMLDivElement>(null);
  const leg1RotateRef = useRef<HTMLDivElement>(null);
  const leg2RotateRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const leftTitleRef = useRef<HTMLSpanElement>(null);
  const rightTitleRef = useRef<HTMLSpanElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Initial page-load entrance choreography
      const introTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      introTl
        .fromTo(
          portraitEntranceRef.current,
          { opacity: 0, y: 28, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, clearProps: 'opacity' }
        )
        .fromTo(
          [leftTitleRef.current, rightTitleRef.current],
          { opacity: 0, y: 34 },
          { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 },
          '-=0.62'
        )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.55'
        )
        .fromTo(
          bioRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.6 },
          '-=0.5'
        );

      // Portavia continuous 3D double-sided card travel: Hero -> About Me -> What I Can Do For You
      const mm = gsap.matchMedia();
      mm.add('(min-width: 810px)', () => {
        const heroEl = sectionRef.current;
        const heroSlot = heroSlotRef.current;
        const leg1Pos = leg1PosRef.current;
        const leg2Pos = leg2PosRef.current;
        const leg1Rot = leg1RotateRef.current;
        const leg2Rot = leg2RotateRef.current;
        const aboutEl = aboutSectionRef.current;
        const aboutSlot = aboutSlotRef.current;
        const whatIDoEl = whatIDoSectionRef.current;
        const whatIDoSlot = whatIDoSlotRef.current;

        if (
          !heroEl ||
          !heroSlot ||
          !leg1Pos ||
          !leg2Pos ||
          !leg1Rot ||
          !leg2Rot ||
          !aboutEl ||
          !aboutSlot ||
          !whatIDoEl ||
          !whatIDoSlot
        ) {
          return;
        }

        const getAboutDelta = () => {
          const from = heroSlot.getBoundingClientRect();
          const to = aboutSlot.getBoundingClientRect();
          return {
            dx: to.left - from.left,
            dy: to.top - from.top,
          };
        };

        const getWhatIDoRelativeDelta = () => {
          const from = aboutSlot.getBoundingClientRect();
          const to = whatIDoSlot.getBoundingClientRect();
          return {
            dx: to.left - from.left,
            dy: to.top - from.top,
          };
        };

        // Leg 1: Hero center -> About Me right column (front portrait face)
        const leg1PosTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            endTrigger: aboutEl,
            end: 'top 20%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        leg1PosTl
          .to(leg1Pos, {
            x: () => getAboutDelta().dx * 0.85,
            y: () => getAboutDelta().dy * 0.45,
            ease: 'none',
            duration: 0.45,
          })
          .to(leg1Pos, {
            x: () => getAboutDelta().dx,
            y: () => getAboutDelta().dy,
            ease: 'none',
            duration: 0.55,
          });

        const leg1RotTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: 'top top',
            endTrigger: aboutEl,
            end: 'top 20%',
            scrub: 0.45,
            invalidateOnRefresh: true,
          },
        });

        leg1RotTl
          .to(leg1Rot, {
            rotateY: 16,
            rotateZ: -2.5,
            scale: 0.96,
            ease: 'none',
            duration: 0.45,
          })
          .to(leg1Rot, {
            rotateY: -8,
            rotateZ: 1.5,
            scale: 1,
            ease: 'none',
            duration: 0.55,
          });

        // Leg 2: About Me right column -> What I Can Do For You right column (flips 180deg to back studio card)
        const leg2PosTl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutEl,
            start: 'center center',
            endTrigger: whatIDoEl,
            end: 'top 20%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        leg2PosTl.to(leg2Pos, {
          x: () => getWhatIDoRelativeDelta().dx,
          y: () => getWhatIDoRelativeDelta().dy,
          ease: 'none',
          duration: 1,
        });

        const leg2RotTl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutEl,
            start: 'center center',
            endTrigger: whatIDoEl,
            end: 'top 20%',
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        leg2RotTl
          .to(leg2Rot, {
            rotateY: 96,
            rotateZ: -3,
            scale: 0.96,
            ease: 'none',
            duration: 0.5,
          })
          .to(leg2Rot, {
            rotateY: 180,
            rotateZ: 3,
            scale: 1,
            ease: 'none',
            duration: 0.5,
          });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [aboutSectionRef, aboutSlotRef, whatIDoSectionRef, whatIDoSlotRef]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative z-20 mx-auto flex min-h-[100svh] w-full max-w-[1200px] flex-col justify-center px-5 pt-[88px] pb-10 sm:px-8"
    >
      {/* Desktop & Tablet 3-column centered hero matching PDF */}
      <div className="hidden min-[810px]:flex min-[810px]:items-center min-[810px]:justify-center min-[810px]:gap-5 lg:gap-7">
        {/* Left: KISHOOR + UI/UX */}
        <div className="flex flex-col items-start justify-center">
          <p
            ref={eyebrowRef}
            className="font-display mb-1 text-[20px] font-semibold tracking-[0.02em] text-[#303030] uppercase lg:text-[24px]"
          >
            {HERO_DATA.eyebrow}
          </p>
          <h1 className="font-display text-[clamp(70px,8.6vw,126px)] leading-[0.94] font-bold tracking-[-0.03em] text-[#303030] uppercase">
            <span ref={leftTitleRef} className="inline-block">
              {HERO_DATA.leftTitle}
            </span>
          </h1>
        </div>

        {/* Center Double-Sided 3D Card Slot (travels Hero -> About Me -> What I Can Do For You) */}
        <div
          ref={heroSlotRef}
          className="relative w-[250px] shrink-0 lg:w-[320px] xl:w-[345px]"
          style={{ aspectRatio: '11 / 14' }}
        >
          <div ref={portraitEntranceRef} className="h-full w-full">
            <div ref={leg1PosRef} className="h-full w-full">
              {/* Perspective container travels WITH the card so 3D vanishing point is always centered */}
              <div
                ref={leg2PosRef}
                className="h-full w-full"
                style={{ perspective: '1200px' }}
              >
                <div ref={leg1RotateRef} className="tilt-card h-full w-full">
                  <div ref={leg2RotateRef} className="tilt-card relative h-full w-full">
                    {/* Front Face: Kishoor Portrait (Hero & About Me) */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-[20px] bg-[#DCDCDC] shadow-[0_12px_36px_rgba(0,0,0,0.08)]"
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    >
                      <img
                        src={portraitImg}
                        alt="Kishoor, UI/UX Designer"
                        width={900}
                        height={1260}
                        fetchPriority="high"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    {/* Back Face: Studio Workspace Showcase (What I Can Do For You) */}
                    <div
                      className="absolute inset-0 overflow-hidden rounded-[20px] bg-[#EAEAEA] shadow-[0_14px_40px_rgba(0,0,0,0.1)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    >
                      <img
                        src={WHAT_I_DO_DATA.defaultImage}
                        alt={WHAT_I_DO_DATA.defaultAlt}
                        className="h-full w-full object-cover grayscale-[18%] contrast-[1.03]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: DESIGNER + Right-aligned Bio */}
        <div className="flex flex-col items-end justify-center">
          <span
            ref={rightTitleRef}
            className="font-display inline-block text-[clamp(70px,8.6vw,126px)] leading-[0.94] font-bold tracking-[-0.03em] text-[#303030] uppercase"
            aria-label={HERO_DATA.rightTitle}
          >
            {HERO_DATA.rightTitle}
          </span>
          <p
            ref={bioRef}
            className="mt-3 max-w-[285px] text-right text-[14.5px] leading-[1.45] font-normal text-[#666666] lg:text-[16px]"
          >
            {HERO_DATA.bio}
          </p>
        </div>
      </div>

      {/* Mobile layout (< 810px) preserving proportions without overflow */}
      <div className="flex flex-col items-center text-center min-[810px]:hidden">
        <p className="font-display text-[19px] font-semibold tracking-[0.03em] text-[#303030] uppercase">
          {HERO_DATA.eyebrow}
        </p>
        <h1 className="font-display mt-1 text-[60px] leading-[0.95] font-bold tracking-[-0.03em] text-[#303030] uppercase sm:text-[74px]">
          {HERO_DATA.leftTitle} {HERO_DATA.rightTitle}
        </h1>
        <div
          className="mt-6 w-[260px] overflow-hidden rounded-[20px] bg-[#DCDCDC] shadow-[0_12px_32px_rgba(0,0,0,0.06)] sm:w-[290px]"
          style={{ aspectRatio: '11 / 14' }}
        >
          <img
            src={portraitImg}
            alt="Kishoor, UI/UX Designer"
            width={900}
            height={1260}
            fetchPriority="high"
            className="h-full w-full object-cover object-top"
          />
        </div>
        <p className="mt-5 max-w-[320px] text-[15px] leading-[1.5] text-[#666666]">
          {HERO_DATA.bio}
        </p>
      </div>
    </section>
  );
}
