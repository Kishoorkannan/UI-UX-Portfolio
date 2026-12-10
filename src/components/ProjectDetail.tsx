import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ProjectDetailData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface ProjectDetailProps {
  detail: ProjectDetailData;
  onBack: () => void;
}

export function ProjectDetail({ detail, onBack }: ProjectDetailProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const experienceRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.7 }
      ).fromTo(
        heroImgRef.current,
        { opacity: 0, y: 28, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.8 },
        '-=0.5'
      );

      if (aboutRef.current) {
        gsap.fromTo(
          aboutRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: aboutRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (experienceRef.current) {
        gsap.fromTo(
          experienceRef.current.children,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: experienceRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (galleryRef.current) {
        gsap.fromTo(
          galleryRef.current.children,
          { opacity: 0, y: 28, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: galleryRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [detail.id]);

  return (
    <div
      ref={containerRef}
      className="mx-auto w-full max-w-[1040px] px-5 pt-[112px] pb-16 sm:px-8 md:pt-[132px] md:pb-24"
    >
      {/* Title + Full-Width Hero Mockup */}
      <section aria-labelledby={`project-title-${detail.id}`}>
        <h1
          id={`project-title-${detail.id}`}
          ref={titleRef}
          className="font-display text-[48px] leading-[1.02] font-bold tracking-[-0.02em] text-[#1A1A1A] uppercase sm:text-[58px] md:text-[64px]"
        >
          {detail.title}
        </h1>

        <div
          ref={heroImgRef}
          className="mt-4 w-full overflow-hidden rounded-[18px] bg-[#F5F5F5] shadow-[0_12px_36px_rgba(0,0,0,0.06)] sm:mt-5 sm:rounded-[22px]"
          style={{ aspectRatio: `${detail.heroWidth} / ${detail.heroHeight}` }}
        >
          <img
            src={detail.heroImage}
            alt={detail.heroAlt}
            width={detail.heroWidth}
            height={detail.heroHeight}
            fetchPriority="high"
            className="h-full w-full object-cover object-center"
          />
        </div>
      </section>

      {/* About Website */}
      <section ref={aboutRef} className="mt-12 md:mt-16">
        <h2 className="font-display text-[38px] leading-[1.05] font-bold tracking-[-0.02em] text-[#1A1A1A] uppercase sm:text-[46px] md:text-[52px]">
          {detail.aboutHeading}
        </h2>
        <div className="mt-4 space-y-3.5 text-[15.5px] leading-[1.65] text-[#666666] sm:text-[16.5px]">
          {detail.aboutParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Design Story + 2-Column Mockup Gallery */}
      <section ref={experienceRef} className="mt-12 md:mt-16">
        <h2 className="font-display text-[38px] leading-[1.05] font-bold tracking-[-0.02em] text-[#1A1A1A] uppercase sm:text-[46px] md:text-[52px]">
          {detail.sectionHeading}
        </h2>
        <p className="mt-4 text-[15.5px] leading-[1.65] text-[#666666] sm:text-[16.5px]">
          {detail.sectionIntro}
        </p>

        {/* 2-Column Square Showcase Grid */}
        <div
          ref={galleryRef}
          className="mt-8 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2"
        >
          {detail.galleryImages.map((img) => (
            <div
              key={img.alt}
              className="overflow-hidden rounded-[18px] bg-[#F5F5F5] shadow-[0_10px_30px_rgba(0,0,0,0.06)] sm:rounded-[20px]"
              style={{ aspectRatio: `${detail.galleryWidth} / ${detail.galleryHeight}` }}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={detail.galleryWidth}
                height={detail.galleryHeight}
                className="h-full w-full object-cover object-center"
              />
            </div>
          ))}
        </div>

        {/* Closing Paragraphs */}
        <div className="mt-8 space-y-3.5 text-[15.5px] leading-[1.65] text-[#666666] sm:text-[16.5px]">
          {detail.closingParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </section>

      {/* Centered Go Back Pill matching PDF */}
      <div className="mt-12 flex justify-center md:mt-14">
        <button
          type="button"
          onClick={onBack}
          className="group inline-flex cursor-pointer items-center gap-2"
        >
          <span
            aria-hidden="true"
            className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-[#111111] text-white shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-1"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </span>
          <span className="inline-flex h-[42px] items-center justify-center rounded-full bg-[#111111] px-7 text-[15px] font-medium text-white shadow-sm transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-[#404040]">
            {detail.backLabel}
          </span>
        </button>
      </div>
    </div>
  );
}
