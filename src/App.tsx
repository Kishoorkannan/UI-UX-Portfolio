import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WhatIDoSection } from './components/WhatIDoSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';
import { PROJECT_DETAILS } from './data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

function parseProjectFromLocation(): string | null {
  const hashMatch = window.location.hash.match(/^#\/projects\/([^/]+)$/);
  if (hashMatch && hashMatch[1] in PROJECT_DETAILS) {
    return hashMatch[1];
  }
  const pathMatch = window.location.pathname.match(/^\/projects\/([^/]+)$/);
  if (pathMatch && pathMatch[1] in PROJECT_DETAILS) {
    return pathMatch[1];
  }
  return null;
}

type PendingReturn =
  | { type: 'project'; projectId: string }
  | { type: 'nav'; href: string }
  | null;

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const aboutSectionRef = useRef<HTMLElement>(null);
  const aboutSlotRef = useRef<HTMLDivElement>(null);
  const whatIDoSectionRef = useRef<HTMLElement>(null);
  const whatIDoSlotRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<string | null>(parseProjectFromLocation);
  const activeProjectRef = useRef<string | null>(activeProject);
  const pendingReturnRef = useRef<PendingReturn>(null);

  useEffect(() => {
    activeProjectRef.current = activeProject;
  }, [activeProject]);

  useEffect(() => {
    const onHashChange = () => {
      const nextProject = parseProjectFromLocation();
      if (!nextProject && activeProjectRef.current && !pendingReturnRef.current) {
        // Browser Back from a project detail page should restore the clicked project card
        pendingReturnRef.current = { type: 'project', projectId: activeProjectRef.current };
      }
      setActiveProject(nextProject);
    };

    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [activeProject]);

  const scrollToTarget = useCallback((href: string) => {
    lenisRef.current?.resize();

    if (href === '#home') {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.1 });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -28, duration: 1.1 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useLayoutEffect(() => {
    if (activeProject !== null) return;
    const pending = pendingReturnRef.current;
    if (!pending) return;

    pendingReturnRef.current = null;
    const lenis = lenisRef.current;
    lenis?.resize();

    if (pending.type === 'nav') {
      if (pending.href === '#home') {
        lenis?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
        return;
      }

      window.scrollTo(0, 0);
      lenis?.scrollTo(0, { immediate: true, force: true });

      requestAnimationFrame(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
        scrollToTarget(pending.href);
      });
      return;
    }

    // Reset to top first so sticky project wrappers sit at their natural document positions
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });

    const targetEl =
      document.getElementById(`project-${pending.projectId}`) ??
      document.getElementById('projects');
    if (!targetEl) return;

    const topOffset = window.innerWidth >= 810 ? 108 : 88;
    const targetY = Math.max(
      0,
      Math.round(targetEl.getBoundingClientRect().top + window.scrollY - topOffset)
    );

    window.scrollTo(0, targetY);
    lenis?.scrollTo(targetY, { immediate: true, force: true });

    const rafId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
      window.scrollTo(0, targetY);
      lenisRef.current?.scrollTo(targetY, { immediate: true, force: true });
      ScrollTrigger.update();
    });

    return () => cancelAnimationFrame(rafId);
  }, [activeProject, scrollToTarget]);

  const handleNavigate = useCallback(
    (href: string) => {
      if (activeProject) {
        pendingReturnRef.current = { type: 'nav', href };
        window.history.replaceState(null, '', href === '#home' ? '#' : href);
        setActiveProject(null);
        return;
      }

      scrollToTarget(href);
    },
    [activeProject, scrollToTarget]
  );

  const handleSelectProject = useCallback((projectId: string) => {
    if (!(projectId in PROJECT_DETAILS)) return;
    window.location.hash = `#/projects/${projectId}`;
    setActiveProject(projectId);
    if (lenisRef.current) {
      lenisRef.current.resize();
      lenisRef.current.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const handleBackToProjects = useCallback(() => {
    if (activeProject) {
      pendingReturnRef.current = { type: 'project', projectId: activeProject };
    }
    window.history.replaceState(null, '', '#projects');
    setActiveProject(null);
  }, [activeProject]);

  const activeDetail = activeProject ? PROJECT_DETAILS[activeProject] : null;

  return (
    <div className="min-h-screen bg-white text-[#1A1A1A]">
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} />
      <main>
        {activeDetail ? (
          <ProjectDetail key={activeDetail.id} detail={activeDetail} onBack={handleBackToProjects} />
        ) : (
          <>
            <HeroSection
              aboutSectionRef={aboutSectionRef}
              aboutSlotRef={aboutSlotRef}
              whatIDoSectionRef={whatIDoSectionRef}
              whatIDoSlotRef={whatIDoSlotRef}
            />
            <AboutSection
              sectionRef={aboutSectionRef}
              slotRef={aboutSlotRef}
              onNavigate={handleNavigate}
            />
            <WhatIDoSection
              sectionRef={whatIDoSectionRef}
              slotRef={whatIDoSlotRef}
            />
            <ProjectsSection onSelectProject={handleSelectProject} />
            <SkillsSection />
            <ContactSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
