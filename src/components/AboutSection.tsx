import { useEffect, useRef, useState, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portraitImg from '../assets/portrait.webp';
import { ABOUT_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  sectionRef: RefObject<HTMLElement | null>;
  slotRef: RefObject<HTMLDivElement | null>;
  onNavigate: (href: string) => void;
}

export function AboutSection({ sectionRef, slotRef, onNavigate }: AboutSectionProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setPrefersReduced(reduced);
    if (reduced) return;

    const ctx = gsap.context(() => {
      // Reveal text block
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [sectionRef]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 mx-auto w-full max-w-[1040px] px-5 py-16 sm:px-8 md:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 min-[810px]:grid-cols-[minmax(0,440px)_1fr] min-[810px]:gap-10 lg:grid-cols-[minmax(0,500px)_1fr] lg:gap-14">
        {/* Left Content Column */}
        <div ref={contentRef} className="relative z-20 max-w-[500px]">
          <h2 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-[#303030] uppercase sm:text-[52px] md:text-[58px]">
            {ABOUT_DATA.heading}
          </h2>

          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#666666] sm:text-[16.5px]">
            {ABOUT_DATA.paragraph}
          </p>

          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#666666] sm:text-[16.5px]">
            {ABOUT_DATA.roleSummary}
          </p>

          {/* Call Today & Email */}
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <p className="text-[13.5px] font-normal text-[#666666]">{ABOUT_DATA.phoneLabel}</p>
              <a
                href={ABOUT_DATA.phoneHref}
                className="portavia-link mt-1 inline-block text-[15.5px] font-medium text-[#303030]"
              >
                {ABOUT_DATA.phoneValue}
              </a>
            </div>
            <div>
              <p className="text-[13.5px] font-normal text-[#666666]">{ABOUT_DATA.emailLabel}</p>
              <a
                href={ABOUT_DATA.emailHref}
                className="portavia-link mt-1 inline-block text-[15.5px] font-medium text-[#303030]"
              >
                {ABOUT_DATA.emailValue}
              </a>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#projects');
              }}
              className="pill-cta px-8 py-2.5 text-[16.5px]"
            >
              {ABOUT_DATA.ctaLabel}
            </a>
          </div>
        </div>

        {/* Right Destination Slot where Hero portrait card docks on scroll */}
        <div className="hidden justify-end min-[810px]:flex">
          <div
            ref={slotRef}
            aria-hidden={!prefersReduced}
            className="w-[250px] shrink-0 overflow-hidden rounded-[20px] lg:w-[320px] xl:w-[345px]"
            style={{ aspectRatio: '11 / 14' }}
          >
            {prefersReduced && (
              <img
                src={portraitImg}
                alt="Kishoor, UI/UX Designer"
                width={900}
                height={1260}
                className="h-full w-full object-cover object-top"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
