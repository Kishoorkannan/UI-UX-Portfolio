import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import portraitImg from '../assets/portrait.webp';
import { ABOUT_DATA, CONTACT_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const formWrapRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (formWrapRef.current) {
        gsap.fromTo(
          formWrapRef.current.children,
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

      // Portavia scroll-scrubbed 3D perspective tilt on Contact portrait (desktop/tablet)
      const mm = gsap.matchMedia();
      mm.add('(min-width: 810px)', () => {
        if (!portraitRef.current || !sectionRef.current) return;

        gsap.fromTo(
          portraitRef.current,
          { rotateY: -18, rotateZ: 2 },
          {
            rotateY: 14,
            rotateZ: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="mx-auto w-full max-w-[1040px] px-5 pt-16 pb-20 sm:px-8 md:pt-24 md:pb-28"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[290px_1fr] md:gap-12 lg:grid-cols-[330px_1fr] lg:gap-16">
        {/* Left Portrait Card */}
        <div className="tilt-perspective mx-auto w-[250px] sm:w-[290px] md:mx-0 md:w-full">
          <div
            ref={portraitRef}
            className="tilt-card overflow-hidden rounded-[20px] bg-[#DCDCDC] shadow-[0_12px_36px_rgba(0,0,0,0.06)]"
            style={{ aspectRatio: '5 / 7' }}
          >
            <img
              src={portraitImg}
              alt="Kishoor portrait"
              loading="lazy"
              width={900}
              height={1260}
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Right Form Column */}
        <div ref={formWrapRef}>
          <h2 className="font-display text-[42px] leading-[1.05] font-bold tracking-[-0.02em] text-[#303030] uppercase sm:text-[52px] md:text-[58px]">
            {CONTACT_DATA.heading}
          </h2>
          <p className="mt-3 max-w-[460px] text-[15px] leading-[1.55] text-[#666666] sm:text-[16px]">
            {CONTACT_DATA.subtitle}
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col">
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 text-[13.5px] font-medium text-[#303030]"
                >
                  {CONTACT_DATA.nameLabel}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder={CONTACT_DATA.namePlaceholder || undefined}
                  className="h-[48px] w-full rounded-full bg-[#F5F5F5] px-5 text-[15px] text-[#303030] placeholder:text-[#A3A3A3] transition-colors duration-200 focus:bg-[#EFEFEF]"
                />
              </div>

              <div className="flex flex-col">
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 text-[13.5px] font-medium text-[#303030]"
                >
                  {CONTACT_DATA.emailLabel}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder={CONTACT_DATA.emailPlaceholder || undefined}
                  className="h-[48px] w-full rounded-full bg-[#F5F5F5] px-5 text-[15px] text-[#303030] placeholder:text-[#A3A3A3] transition-colors duration-200 focus:bg-[#EFEFEF]"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <label
                htmlFor="contact-message"
                className="mb-1.5 text-[13.5px] font-medium text-[#303030]"
              >
                {CONTACT_DATA.messageLabel}
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder={CONTACT_DATA.messagePlaceholder || undefined}
                className="min-h-[122px] w-full resize-y rounded-[16px] bg-[#F5F5F5] px-5 py-3.5 text-[15px] text-[#303030] placeholder:text-[#A3A3A3] transition-colors duration-200 focus:bg-[#EFEFEF]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button type="submit" className="pill-cta cursor-pointer px-10 py-2.5 text-[16.5px]">
                {CONTACT_DATA.submitLabel}
              </button>

              {submitted && (
                <p role="status" className="text-[14.5px] font-medium text-[#303030]">
                  Thank you, {name}. Reach me directly at{' '}
                  <a
                    href={`${ABOUT_DATA.emailHref}?subject=${encodeURIComponent(`Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(message)}`}
                    className="underline underline-offset-2"
                  >
                    {ABOUT_DATA.emailValue}
                  </a>
                  .
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
