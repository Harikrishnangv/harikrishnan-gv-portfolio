import { SITE_LOCATION } from '@core/config/site.config';
import {
  HeroActionLabels,
  HeroProofItem,
  HeroQuickLink,
  HeroSectionDot,
  ProfileData,
} from '@core/models/portfolio.model';

export const PROFILE_DATA: ProfileData = {
  brand: 'HGV',
  fullName: 'Harikrishnan G V',
  title: 'Java Backend Developer',
  tagline: 'Engineering reliable systems. Building meaningful experiences.',
  heroHeadline: 'I engineer reliable Java & Spring Boot backend systems.',
  heroStatement: 'Open to Java Backend Developer roles',
  heroSupporting:
    'Java Backend Developer with 1+ year of experience. I built REST APIs, JWT-secured microservices and payment, SMS and shipment integrations for a US healthcare platform.',
  heroExploringLabel: 'Currently exploring:',
  heroExploringTopics: 'System Design, Kafka, Cloud Deployment',
  location: SITE_LOCATION,
  shortLocation: SITE_LOCATION,
  portraitSrc: 'images/harikrishnan-portrait.webp',
  portraitSrcset:
    'images/harikrishnan-portrait-400.webp 400w, images/harikrishnan-portrait-600.webp 600w, images/harikrishnan-portrait.webp 836w',
  portraitSizes: '(max-width: 639px) 300px, (max-width: 1023px) 330px, 372px',
  portraitWidth: 836,
  portraitHeight: 1080,
  resumePdfPath: 'resume/Resume_Harikrishnan_GV.pdf',
  resumeDownloadFilename: 'Resume_Harikrishnan_GV.pdf',
  resumeAvailable: true,
  email: 'harigvkrishna208@gmail.com',
  phone: '+91 87549 31597',
  linkedinUrl: 'https://www.linkedin.com/in/harikrishnangv',
  githubUrl: '',
};

export const HERO_ACTION_LABELS: HeroActionLabels = {
  viewProjects: 'View Projects',
  copyEmail: 'Copy Email',
  copyEmailDone: 'Copied ✓',
  downloadResume: 'Resume (PDF)',
  sectionNavAriaLabel: 'Section navigation',
  techListAriaLabel: 'Core backend technologies',
  proofListAriaLabel: 'Verified backend engineering highlights',
  jumpPrefix: 'Jump to ',
};

export const HERO_PROOF_ITEMS: readonly HeroProofItem[] = [
  {
    id: 'production-tenure',
    value: 'Zoondia Software',
    label: 'Junior Software Engineer',
    meta: 'Jul 2025 – Nov 2026',
  },
  {
    id: 'healthcare-platforms',
    value: '2 healthcare platforms',
    label: 'E-commerce and CRM',
  },
  {
    id: 'service-integrations',
    value: 'Payments, SMS & shipping',
    label: 'Webhook and OTP security',
  },
];

export const HERO_TECH_CHIPS: readonly string[] = [
  'Java',
  'Spring Boot',
  'Hibernate',
  'Spring Security (JWT)',
  'MySQL',
  'Docker',
  'CI/CD',
  'REST APIs',
];

export const HERO_SECTION_DOTS: readonly HeroSectionDot[] = [
  { id: 'hero', label: 'Intro' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_QUICK_LINKS: readonly HeroQuickLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/harikrishnangv',
  },
];
