import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillIcon } from './SkillIcons';

gsap.registerPlugin(ScrollTrigger);

export function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headerRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { opacity: 0, y: 26 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="mx-auto w-full max-w-[1040px] px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Centered Header */}
      <div ref={headerRef} className="mx-auto flex max-w-[500px] flex-col items-center text-center">
        <h2 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-[#303030] uppercase sm:text-[52px] md:text-[58px]">
          {SKILLS_DATA.heading}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.55] text-[#666666] sm:text-[16px]">
          {SKILLS_DATA.subtitle}
        </p>
      </div>

      {/* 3x2 Skill Cards Grid */}
      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
      >
        {SKILLS_DATA.items.map((skill) => (
          <div
            key={skill.id}
            className="flex flex-col justify-between rounded-[12px] border border-[#DCDCDC] bg-white px-6 py-5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#111111]"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-[18px] font-semibold text-[#303030]">{skill.name}</h3>
              <SkillIcon type={skill.icon} />
            </div>
            <p className="mt-4 text-[14px] leading-[1.55] text-[#666666] sm:text-[14.5px]">
              {skill.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
