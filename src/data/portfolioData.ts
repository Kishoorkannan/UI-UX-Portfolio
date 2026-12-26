import openMindsImg from '../assets/project-open-minds.webp';
import truseafishImg from '../assets/project-truseafish.webp';
import kiddoImg from '../assets/project-kiddo.webp';
import elderlycareImg from '../assets/project-elderlycare.webp';
import omwsImg1 from '../assets/omws-1.webp';
import omwsImg2 from '../assets/omws-2.webp';
import omwsImg3 from '../assets/omws-3.webp';
import truseafishImg1 from '../assets/truseafish-1.webp';
import truseafishImg2 from '../assets/truseafish-2.webp';
import truseafishImg3 from '../assets/truseafish-3.webp';
import kiddoImg1 from '../assets/kiddo-1.webp';
import kiddoImg2 from '../assets/kiddo-2.webp';
import kiddoImg3 from '../assets/kiddo-3.webp';
import elderlyImg1 from '../assets/elderly-1.webp';
import elderlyImg2 from '../assets/elderly-2.webp';
import elderlyImg3 from '../assets/elderly-3.webp';
import mothrlyImg from '../assets/project-mothrly.webp';
import mothrlyImg1 from '../assets/mothrly-1.webp';
import mothrlyImg2 from '../assets/mothrly-2.webp';
import mothrlyImg3 from '../assets/mothrly-3.webp';
import lead101Img from '../assets/project-lead101.webp';
import lead101Img1 from '../assets/lead101-1.webp';
import lead101Img2 from '../assets/lead101-2.webp';
import lead101Img3 from '../assets/lead101-3.webp';
import serviceWebImg from '../assets/service-web.webp';
import serviceProductImg from '../assets/service-product.webp';
import serviceMobileImg from '../assets/service-mobile.webp';
import serviceFrontendImg from '../assets/service-frontend.webp';

export interface NavItem {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  hasDetailPage?: boolean;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  points: string[];
  image: string;
  alt: string;
}

export type SkillIconType = 'figma' | 'xd' | 'html' | 'css' | 'js' | 'react';

export interface SkillItem {
  id: string;
  name: string;
  icon: SkillIconType;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
];

export const HERO_DATA = {
  eyebrow: 'KISHOOR',
  leftTitle: 'UI/UX',
  rightTitle: 'DESIGNER',
  bio: "I'm a UI/UX Designer specializing in user-centered digital products and web Experiences",
};

export const ABOUT_DATA = {
  heading: 'ABOUT ME',
  paragraph:
    "Hi, I'm Kishoor — a UI/UX Designer passionate about creating meaningful digital experiences through intuitive interfaces, thoughtful interactions, and user-centered design. I enjoy transforming ideas into functional and visually engaging websites and applications.",
  roleSummary:
    "Across educational portals, accessible healthcare sites, and e-commerce platforms for seafood and kids' essentials, I focus on clear information architecture, responsive layouts, and intuitive user flows using Figma, Adobe XD, and modern front-end code.",
  phoneLabel: 'Call Today :',
  phoneValue: '+91 93611 51801',
  phoneHref: 'tel:+919361151801',
  emailLabel: 'Email :',
  emailValue: 'Kishoorkannan157@gmail.com',
  emailHref: 'mailto:Kishoorkannan157@gmail.com',
  ctaLabel: 'MY STORY',
};

export const WHAT_I_DO_DATA = {
  heading: 'WHAT I CAN DO FOR YOU',
  subtitle:
    'As a UI/UX designer, I am a visual storyteller crafting experiences that connect deeply and spark creativity.',
  defaultImage: serviceFrontendImg,
  defaultAlt: 'Minimalist design and development workspace desk setup',
  items: [
    {
      id: 'website-design',
      number: '1.',
      title: 'WEBSITE DESIGN',
      points: [
        'Responsive business and portfolio websites',
        'Conversion-focused landing page layouts',
        'Clear typography hierarchy and visual polish',
        'Accessible experiences across desktop and mobile',
      ],
      image: serviceWebImg,
      alt: 'Modern responsive website design on laptop',
    },
    {
      id: 'product-design',
      number: '2.',
      title: 'PRODUCT DESIGN',
      points: [
        'End-to-end digital product strategy and flows',
        'Scalable design systems and component libraries',
        'SaaS dashboards and complex workflow UI',
        'Iterative user research and product refinement',
      ],
      image: serviceProductImg,
      alt: 'SaaS product analytics dashboard interface',
    },
    {
      id: 'mobile-app-design',
      number: '3.',
      title: 'MOBILE APP DESIGN',
      points: [
        'Native iOS and Android interface design',
        'Wireframing and interactive app prototyping',
        'Intuitive user flows and gesture interactions',
        'Usability testing and mobile micro-animations',
      ],
      image: serviceMobileImg,
      alt: 'Mobile app user interface design showcase',
    },
    {
      id: 'front-end-development',
      number: '4.',
      title: 'FRONT END DEVELOPMENT',
      points: [
        'Clean semantic HTML, CSS, and modern JavaScript',
        'Interactive React and TypeScript UI components',
        'Smooth scroll and motion choreography',
        'Performance optimization and cross-device fidelity',
      ],
      image: serviceFrontendImg,
      alt: 'Minimalist workspace monitor and laptop showing frontend code',
    },
  ] as ServiceItem[],
};

export const PROJECTS_DATA = {
  heading: 'FEATURED PROJECTS',
  subtitle:
    'A collection of my design projects, where creativity meets functionality to create meaningful and user-friendly digital experiences.',
  items: [
    {
      id: 'open-minds',
      badge: 'Website Design',
      title: 'OPEN MINDS WORLD SCHOOL',
      description:
        'Created clean and intuitive website layouts aligned with client requirements, enhancing usability, content structure, and visual consistency.',
      image: openMindsImg,
      alt: 'Open Minds World School desk scene with laptop, books, and notebook',
      hasDetailPage: true,
    },
    {
      id: 'truseafish',
      badge: 'Website Design',
      title: 'TRUSEAFISH',
      description:
        'Redesigned a seafood e-commerce platform with improved product discovery, intuitive navigation, seafood categorization, and a seamless shopping experience.',
      image: truseafishImg,
      alt: 'Truseafish Website Design ocean fishing boat casting net at sunrise',
      hasDetailPage: true,
    },
    {
      id: 'kiddo',
      badge: 'Website Design',
      title: 'KIDDO',
      description:
        "Designed a kids' shopping platform featuring clothing, toys, accessories, and children's essentials with intuitive browsing and a smooth checkout experience.",
      image: kiddoImg,
      alt: "Kiddo Website Design studio setup with teddy bear, kids' clothing rack, and wooden toys",
      hasDetailPage: true,
    },
    {
      id: 'elderlycare',
      badge: 'Website Design',
      title: 'ELDERLY WELLNESS',
      description:
        'Redesigned the website with accessible layouts, clear information architecture, and intuitive navigation to improve the overall user experience.',
      image: elderlycareImg,
      alt: 'Elderly Wellness caregiver smiling and holding hands with senior woman',
      hasDetailPage: true,
    },
    {
      id: 'mothrly',
      badge: 'Mobile App Design',
      title: 'MOTHRLY',
      description:
        'Designed an all-in-one maternal care platform bringing together doctor consultations, nanny hiring, doula support, pediatric care, prenatal yoga, and baby growth tracking.',
      image: mothrlyImg,
      alt: 'Motherly maternal care specialists team portrait',
      hasDetailPage: true,
    },
    {
      id: 'lead101',
      badge: 'Product Design',
      title: 'LEAD101',
      description:
        'Designed an admissions CRM platform for educational institutions combining analytics, automation, and intuitive workflows across the admission lifecycle.',
      image: lead101Img,
      alt: 'Lead101 admissions CRM analytics dashboards on dual studio monitors',
      hasDetailPage: true,
    },
  ] as ProjectItem[],
};

export const SKILLS_DATA = {
  heading: 'MY SKILLS',
  subtitle:
    'A blend of creative and technical skills to craft intuitive digital experiences.',
  items: [
    {
      id: 'figma',
      name: 'Figma',
      icon: 'figma',
      description:
        'Designing wireframes, interactive prototypes, and scalable design systems for modern digital products.',
    },
    {
      id: 'xd',
      name: 'Adobe XD',
      icon: 'xd',
      description:
        'Crafting user flows, clean UI layouts, and interactive prototypes tailored for seamless developer handoff.',
    },
    {
      id: 'html',
      name: 'HTML',
      icon: 'html',
      description:
        'Writing clean, semantic, and accessible markup to structure responsive websites and web applications.',
    },
    {
      id: 'css',
      name: 'CSS',
      icon: 'css',
      description:
        'Styling responsive layouts, refined typography, and smooth transitions using modern CSS and Grid systems.',
    },
    {
      id: 'js',
      name: 'JavaScript',
      icon: 'js',
      description:
        'Building dynamic interactivity, smooth DOM behavior, and engaging user-centered experiences on the web.',
    },
    {
      id: 'react',
      name: 'React',
      icon: 'react',
      description:
        'Creating reusable UI components and fast, scalable interfaces for modern single-page web applications.',
    },
  ] as SkillItem[],
};

export const CONTACT_DATA = {
  heading: "LET'S WORK TOGETHER",
  subtitle:
    "Let's build something impactful together—whether it's your brand, your website, or your next big idea.",
  nameLabel: 'Name',
  namePlaceholder: '',
  emailLabel: 'Email',
  emailPlaceholder: '',
  messageLabel: 'What Can I Help You...',
  messagePlaceholder: '',
  submitLabel: 'SUBMIT',
};

export interface ProjectDetailData {
  id: string;
  title: string;
  heroImage: string;
  heroAlt: string;
  heroWidth: number;
  heroHeight: number;
  aboutHeading: string;
  aboutParagraphs: string[];
  sectionHeading: string;
  sectionIntro: string;
  galleryWidth: number;
  galleryHeight: number;
  galleryImages: { src: string; alt: string }[];
  closingParagraphs: string[];
  backLabel: string;
}

export const PROJECT_DETAILS: Record<string, ProjectDetailData> = {
  'open-minds': {
    id: 'open-minds',
    title: 'OMWS',
    heroImage: omwsImg1,
    heroAlt: 'Open Minds World School campus aerial view',
    heroWidth: 1800,
    heroHeight: 817,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      'Open Minds World School is a CBSE-affiliated educational institution in Shivamogga, Karnataka, focused on student-centric learning, creativity, innovation, and leadership.',
      "The website redesign focuses on translating the school's progressive educational philosophy into a modern, intuitive, and engaging digital experience, simplifying information discovery and admission journeys for parents and prospective students.",
    ],
    sectionHeading: 'DESIGNING BETTER LEARNING EXPERIENCES',
    sectionIntro:
      "The goal behind the Open Minds World School website redesign was to create a modern, intuitive, and engaging digital experience. Every section is thoughtfully structured to simplify navigation, showcase the school's educational values, and make information and admissions easily accessible to parents and prospective students.",
    galleryWidth: 1200,
    galleryHeight: 1196,
    galleryImages: [
      {
        src: omwsImg2,
        alt: 'Open Minds World School website redesign displayed on desktop monitor',
      },
      {
        src: omwsImg3,
        alt: 'Open Minds World School mobile website experience mockup',
      },
    ],
    closingParagraphs: [
      "The design approach focuses on balancing visual appeal with functionality through clean layouts, consistent typography, purposeful imagery, and a clear visual hierarchy. A cohesive design system ensures consistency across pages while reflecting the school's identity and learning philosophy.",
      "With a responsive, user-centric approach, the redesign aims to strengthen the school's digital presence, build trust with parents, and create a seamless browsing experience across devices.",
    ],
    backLabel: 'Go Back',
  },
  truseafish: {
    id: 'truseafish',
    title: 'TRUSEA FISH',
    heroImage: truseafishImg1,
    heroAlt: 'TruSeaFish fresh seafood e-commerce desktop website redesign',
    heroWidth: 1800,
    heroHeight: 1095,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      "TruSeaFish is a seafood e-commerce platform focused on bringing fresh fish and seafood directly to customers' doorsteps. The website redesign aims to simplify the seafood shopping experience through intuitive navigation, clear product categorisation, realistic product imagery, and seamless product discovery.",
      "The design reflects the brand's commitment to freshness, hygiene, and transparency, creating a trustworthy and visually engaging shopping experience.",
    ],
    sectionHeading: 'BRINGING OCEAN FRESHNESS TO DIGITAL EXPERIENCES',
    sectionIntro:
      'The purpose behind the TruSeaFish website redesign was to transform traditional seafood shopping into a seamless, intuitive, and trustworthy digital experience. Every section is thoughtfully designed to simplify product discovery, highlight seafood freshness, and create an effortless purchasing journey.',
    galleryWidth: 1200,
    galleryHeight: 1200,
    galleryImages: [
      {
        src: truseafishImg2,
        alt: 'TruSeaFish product detail view displayed on a tablet',
      },
      {
        src: truseafishImg3,
        alt: 'TruSeaFish mobile e-commerce shopping interface',
      },
    ],
    closingParagraphs: [
      'Through realistic product imagery, clear categorisation, consistent typography, and user-centric navigation, the redesign aims to strengthen brand credibility and make online seafood shopping more engaging, convenient, and accessible.',
    ],
    backLabel: 'Go Back',
  },
  kiddo: {
    id: 'kiddo',
    title: 'KIDDO',
    heroImage: kiddoImg1,
    heroAlt: 'Kiddo kids e-commerce sign-in and hero interface on laptop',
    heroWidth: 1800,
    heroHeight: 1095,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      'Kiddo is a kids-focused e-commerce platform offering a wide range of clothing, toys, accessories, and everyday essentials. The design focuses on creating a playful, modern, and intuitive shopping experience for parents.',
      'With clear product categorisation, engaging visuals, and seamless navigation, the platform aims to make shopping for little ones simple, convenient, and enjoyable.',
    ],
    sectionHeading: 'DESIGNING FOR LITTLE ONES, SIMPLIFYING SHOPPING',
    sectionIntro:
      'The purpose behind Kiddo was to create a playful, intuitive, and engaging e-commerce experience that simplifies shopping for parents. Every section is thoughtfully designed to enhance product discovery, streamline navigation, and support effortless purchasing decisions.',
    galleryWidth: 1200,
    galleryHeight: 1200,
    galleryImages: [
      {
        src: kiddoImg2,
        alt: 'Kiddo e-commerce category browsing interface on mounted tablet',
      },
      {
        src: kiddoImg3,
        alt: 'Kiddo product detail page mockup on tablet',
      },
    ],
    closingParagraphs: [
      'Through vibrant visuals, clean layouts, clear product categorisation, and a consistent design system, the platform aims to deliver a delightful, trustworthy, and seamless shopping experience across devices.',
    ],
    backLabel: 'Go Back',
  },
  elderlycare: {
    id: 'elderlycare',
    title: 'ELDERLY WELLNESS',
    heroImage: elderlyImg1,
    heroAlt: 'Elderly Wellness website hero section displayed on a laptop on a wooden table',
    heroWidth: 1800,
    heroHeight: 1095,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      'Elderly Wellness is a healthcare platform dedicated to providing personalised home care, skilled nursing, physiotherapy, and recovery support. The website redesign focuses on creating a compassionate, accessible, and trustworthy digital experience for individuals and families seeking professional care.',
      'Through intuitive navigation, warm visuals, and clear service information, the redesign aims to simplify care discovery and help families make confident healthcare decisions.',
    ],
    sectionHeading: 'MAKING CARE MORE ACCESSIBLE',
    sectionIntro:
      'The purpose behind the Elderly Wellness website redesign was to create a compassionate, accessible, and user-friendly digital experience that bridges the gap between families and professional healthcare services.',
    galleryWidth: 1200,
    galleryHeight: 1200,
    galleryImages: [
      {
        src: elderlyImg2,
        alt: 'Elderly Wellness Care you can Count on section mockup on laptop',
      },
      {
        src: elderlyImg3,
        alt: 'Elderly Wellness nursing care article page mockup on laptop',
      },
    ],
    closingParagraphs: [
      'Through intuitive navigation, warm imagery, thoughtful typography, and a consistent visual identity, the redesign aims to simplify service discovery, build trust, and help families confidently access quality care for their loved ones from the comfort of home.',
    ],
    backLabel: 'Go Back',
  },
  mothrly: {
    id: 'mothrly',
    title: 'MOTHRLY',
    heroImage: mothrlyImg1,
    heroAlt: 'Motherly mobile app splash screen displayed on smartphone resting on wooden surface',
    heroWidth: 1800,
    heroHeight: 1095,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      'Motherly is an all-in-one maternal care platform designed to support parents throughout pregnancy, childbirth, and early parenting. The platform brings together trusted healthcare services—including doctor consultations, nanny hiring, doula support, pediatric care, prenatal yoga, and baby growth tracking—into one seamless digital experience.',
      'Rather than switching between multiple apps and providers, parents can discover, book, and manage essential care services from a single intuitive interface.',
    ],
    sectionHeading: 'BUILT AROUND EVERYDAY CARE.',
    sectionIntro:
      'Motherly was designed with the belief that quality maternal care should be simple, connected, and always within reach. Every feature is thoughtfully organized to reduce stress, streamline decision-making, and help parents focus on what truly matters.',
    galleryWidth: 1200,
    galleryHeight: 1200,
    galleryImages: [
      {
        src: mothrlyImg2,
        alt: 'Motherly mobile app Vaccination at Home screen held outdoors',
      },
      {
        src: mothrlyImg3,
        alt: 'Motherly mobile app Booking Confirmed screen with prenatal yoga session details',
      },
    ],
    closingParagraphs: [
      'Motherly connects parents, doctors, and healthcare providers through seamless vaccination tracking, timely reminders, and simplified child healthcare management.',
    ],
    backLabel: 'Go Back',
  },
  lead101: {
    id: 'lead101',
    title: 'LEAD101',
    heroImage: lead101Img1,
    heroAlt: 'Lead101 institution admin dashboard displayed on a laptop resting on dark stone',
    heroWidth: 1800,
    heroHeight: 1095,
    aboutHeading: 'ABOUT WEBSITE',
    aboutParagraphs: [
      'Lead101 is a modern admissions CRM platform built to simplify how educational institutions manage enquiries, student journeys, and team collaboration. Designed with scalability in mind, the platform combines powerful analytics, automation, and intuitive workflows into a clean experience that helps institutions operate more efficiently.',
      'From lead generation and communication tracking to admissions management and reporting, every interface is crafted to reduce complexity, improve productivity, and provide administrators with complete visibility across the entire admission lifecycle.',
    ],
    sectionHeading: 'BUILT FOR SMARTER ADMISSIONS',
    sectionIntro:
      "Lead101 was designed around a simple idea: managing admissions shouldn't feel overwhelming. Every screen is intentionally structured to surface the right information at the right moment, enabling institutions to make confident decisions with less effort.",
    galleryWidth: 1200,
    galleryHeight: 1200,
    galleryImages: [
      {
        src: lead101Img2,
        alt: 'Lead101 dashboard leads and application pipeline view on desktop monitor',
      },
      {
        src: lead101Img3,
        alt: 'Lead101 conversion analytics and speed to contact view on tablet',
      },
    ],
    closingParagraphs: [
      'The design focuses on clarity, hierarchy, and speed—combining intuitive dashboards, meaningful data visualization, and streamlined workflows into an experience that feels effortless.',
    ],
    backLabel: 'Go Back',
  },
};
