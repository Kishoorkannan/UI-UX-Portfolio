import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

interface FooterProps {
  onNavigate: (href: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ onNavigate }: FooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (!innerRef.current) return;
      gsap.fromTo(
        innerRef.current.children,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <footer
      ref={footerRef}
      data-cursor="invert"
      className="w-full bg-[#111111] text-white"
    >
      <div
        ref={innerRef}
        className="mx-auto w-full max-w-[1040px] px-5 pt-14 pb-10 sm:px-8 md:pt-16 md:pb-12"
      >
        {/* Top Row: Brand & Contact Info */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-[1.2fr_1fr_1fr] md:gap-10">
          {/* Brand Summary */}
          <div>
            <p className="font-display text-[32px] leading-[1.02] font-bold tracking-[-0.02em] uppercase sm:text-[38px]">
              KISHOOR
            </p>
            <p className="mt-2.5 max-w-[290px] text-[14.5px] leading-[1.55] text-[#A3A3A3]">
              UI/UX Designer crafting user-centered digital products and clean web experiences.
            </p>
          </div>

          {/* Direct Contact */}
          <div className="space-y-4">
            <div>
              <p className="text-[13px] font-normal text-[#8E8E8E]">{ABOUT_DATA.emailLabel}</p>
              <a
                href={ABOUT_DATA.emailHref}
                className="mt-1 inline-block text-[15.5px] font-medium text-white transition-colors duration-200 hover:text-[#B5B5B5]"
              >
                {ABOUT_DATA.emailValue}
              </a>
            </div>
            <div>
              <p className="text-[13px] font-normal text-[#8E8E8E]">{ABOUT_DATA.phoneLabel}</p>
              <a
                href={ABOUT_DATA.phoneHref}
                className="mt-1 inline-block text-[15.5px] font-medium text-white transition-colors duration-200 hover:text-[#B5B5B5]"
              >
                {ABOUT_DATA.phoneValue}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[13px] font-normal text-[#8E8E8E]">Navigation</p>
            <ul className="mt-2.5 flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNav(e, link.href)}
                    className="inline-block text-[15px] font-medium text-[#D4D4D4] transition-all duration-200 hover:translate-x-0.5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hairline Divider & Bottom Copyright */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 sm:flex-row sm:items-center">
          <p className="text-[13.5px] text-[#8E8E8E]">
            © {new Date().getFullYear()} Kishoor. All rights reserved.
          </p>

          <a
            href="#home"
            onClick={(e) => handleNav(e, '#home')}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[13.5px] font-medium text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#111111]"
          >
            Back to Top
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 19V5" />
              <path d="m5 12 7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
