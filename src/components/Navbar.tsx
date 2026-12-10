import { useEffect, useState } from 'react';
import avatarImg from '../assets/avatar.webp';
import { NAV_ITEMS } from '../data/portfolioData';

interface NavbarProps {
  onNavigate: (href: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-5">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto flex h-[56px] items-center rounded-full border p-[7px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:h-[58px]"
        style={{
          background: isScrolled
            ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.7) 0%, rgba(244, 244, 244, 0.56) 100%)'
            : 'linear-gradient(135deg, rgba(255, 255, 255, 0.8) 0%, rgba(246, 246, 246, 0.68) 100%)',
          backdropFilter: 'blur(18px) saturate(160%)',
          WebkitBackdropFilter: 'blur(18px) saturate(160%)',
          borderColor: isScrolled ? 'rgba(255, 255, 255, 0.82)' : 'rgba(218, 218, 218, 0.75)',
          boxShadow: isScrolled
            ? '0 14px 36px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(0, 0, 0, 0.04)'
            : '0 8px 28px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
        }}
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          aria-label="Scroll to top"
          className="flex h-[40px] w-[40px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#DCDCDC] ring-1 ring-black/10"
        >
          <img
            src={avatarImg}
            alt="Kishoor"
            width={40}
            height={40}
            className="h-full w-full object-cover object-top"
          />
        </a>

        <ul className="mx-3 flex items-center gap-3 sm:mx-6 sm:gap-6 md:mx-8 md:gap-7">
          {NAV_ITEMS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="nav-flip-trigger inline-flex items-center text-[14px] font-medium text-[#303030] sm:text-[15.5px]"
              >
                <span className="nav-flip-wrapper">
                  <span className="nav-flip-inner">
                    <span className="nav-flip-face-default">{item.label}</span>
                    <span className="nav-flip-face-hover" aria-hidden="true">
                      {item.label}
                    </span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          onClick={(e) => handleLinkClick(e, '#contact')}
          className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-full bg-[#111111] px-4 text-[14px] font-medium text-white shadow-[0_2px_8px_rgba(0,0,0,0.14)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#525252] focus-visible:bg-[#525252] sm:h-[42px] sm:px-6 sm:text-[15.5px]"
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
