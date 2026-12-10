import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
  onSelectProject: (projectId: string) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const stackItemRefs = useRef<(HTMLDivElement | null)[]>([]);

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
              start: 'top 82%',
              once: true,
            },
          }
        );
      }

      // Portavia sticky scroll-stacking scale-down (1 -> 0.8) on desktop/tablet (> 809px)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 810px)', () => {
        const items = stackItemRefs.current;
        items.forEach((wrapper, idx) => {
          const card = cardRefs.current[idx];
          const nextWrapper = items[idx + 1];
          if (!wrapper || !card || !nextWrapper) return;

          gsap.fromTo(
            card,
            { scale: 1 },
            {
              scale: 0.8,
              ease: 'none',
              scrollTrigger: {
                trigger: nextWrapper,
                start: 'top bottom',
                end: 'top 120px',
                scrub: true,
              },
            }
          );
        });
      });

      // Mobile gentle card reveal
      mm.add('(max-width: 809px)', () => {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          gsap.fromTo(
            card,
            { opacity: 0, y: 28 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                once: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="mx-auto w-full max-w-[1040px] px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Centered Header */}
      <div ref={headerRef} className="mx-auto flex max-w-[540px] flex-col items-center text-center">
        <h2 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-[#303030] uppercase sm:text-[52px] md:text-[58px]">
          {PROJECTS_DATA.heading}
        </h2>
        <p className="mt-3 text-[15px] leading-[1.55] text-[#666666] sm:text-[16px]">
          {PROJECTS_DATA.subtitle}
        </p>
      </div>

      {/* Stacked Project Cards */}
      <div className="mt-10 flex flex-col md:mt-14">
        {PROJECTS_DATA.items.map((project, idx) => {
          const isLast = idx === PROJECTS_DATA.items.length - 1;
          return (
            <div
              key={project.id}
              id={`project-${project.id}`}
              ref={(el) => {
                stackItemRefs.current[idx] = el;
              }}
              className={`min-[810px]:sticky min-[810px]:top-[92px] ${
                isLast ? 'mb-0' : 'mb-7 min-[810px]:mb-12'
              }`}
              style={{ zIndex: idx + 1 }}
            >
              <article
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-cursor="project"
                role={project.hasDetailPage ? 'button' : undefined}
                tabIndex={project.hasDetailPage ? 0 : undefined}
                aria-label={project.hasDetailPage ? `View ${project.title} details` : undefined}
                onClick={project.hasDetailPage ? () => onSelectProject(project.id) : undefined}
                onKeyDown={
                  project.hasDetailPage
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectProject(project.id);
                        }
                      }
                    : undefined
                }
                className={`group relative w-full overflow-hidden rounded-[18px] bg-[#222222] shadow-[0_14px_40px_rgba(0,0,0,0.08)] sm:rounded-[20px] ${
                  project.hasDetailPage ? 'cursor-pointer' : ''
                }`}
                style={{ aspectRatio: '16 / 10', transformOrigin: 'center top' }}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />

                {/* Balanced contrast scrim matching PDF readability */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-black/28 via-black/48 to-black/38"
                />

                {/* Centered Text Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center sm:px-10">
                  <span className="inline-flex items-center rounded-full border border-white/25 bg-[#1A1A1A]/85 px-4 py-1 text-[12px] font-medium text-white backdrop-blur-sm shadow-sm sm:text-[13.5px]">
                    {project.badge}
                  </span>

                  <h3 className="font-display mt-3 max-w-[820px] text-[26px] leading-[1.06] font-bold tracking-[-0.02em] text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.35)] sm:mt-4 sm:text-[40px] md:text-[48px] lg:text-[56px]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 max-w-[580px] text-[12.5px] leading-[1.5] text-white/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.35)] sm:mt-3 sm:text-[15px]">
                    {project.description}
                  </p>
                </div>
              </article>
            </div>
          );
        })}
      </div>
    </section>
  );
}
