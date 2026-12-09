import { Project, WorkSectionHeader } from '@core/models/portfolio.model';

export const WORK_SECTION_HEADER: WorkSectionHeader = {
  eyebrow: 'Selected Work',
  title: "Backend systems I've built for a US healthcare client",
  subtitle:
    'Java and Spring Boot REST APIs, microservices, payments and automation, delivered with Docker and CI/CD.',
};

const CORE_HEALTHCARE_PROJECTS: readonly Project[] = [
  {
    id: 'healthcare-crm',
    categoryLabel: 'Healthcare / CRM',
    title: 'Healthcare CRM Platform',
    summary:
      'Microservices-based CRM for managing healthcare provider accounts, orders and communication workflows.',
    role: 'Junior Software Engineer at Zoondia Software',
    bullets: [
      'Developed and maintained Spring Boot microservices with JWT-based authentication and secure API access',
      'Built email and SMS workflows with templates, scheduling and automated campaigns',
      'Wrote and optimized SQL queries to support CRM operations and database performance',
      'Built CRM dashboards, reporting modules and Excel export, and contributed Angular frontend enhancements',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Microservices',
      'Spring Data JPA',
      'Spring Security (JWT)',
      'MySQL',
      'Angular',
      'Docker',
    ],
    links: {
      badgeLabel: 'Private client project',
    },
    architecture: {
      note: 'Simplified overview',
      steps: [
        'Angular frontend',
        'Spring Security (JWT)',
        'Spring Boot microservices',
        'Spring Data JPA',
        'MySQL',
      ],
    },
    visible: true,
  },
  {
    id: 'healthcare-ecommerce',
    categoryLabel: 'Healthcare / E-commerce',
    title: 'Healthcare E-commerce Platform',
    summary: 'E-commerce backend supporting the web store and mobile app workflows.',
    role: 'Junior Software Engineer at Zoondia Software',
    bullets: [
      'Developed and maintained REST APIs for product, order, payment, referral, bundle and invoice features',
      'Implemented business workflows and product image management',
      'Improved payment security with webhook verification and OTP validation',
      'Resolved production issues, improved performance and supported Docker and CI/CD deployments',
    ],
    tags: ['Java', 'Hibernate', 'MySQL', 'REST APIs', 'Docker', 'CI/CD'],
    links: {
      badgeLabel: 'Private client project',
    },
    architecture: {
      note: 'Simplified overview',
      steps: ['Web store & mobile clients', 'REST APIs (Java)', 'Hibernate ORM', 'MySQL'],
    },
    visible: true,
  },
];

// Set to a populated Project object with visible: true to render a 3rd card; null omits it cleanly.
const OPTIONAL_PERSONAL_PROJECT: Project | null = null;

export const WORK_PROJECTS: readonly Project[] = [
  ...CORE_HEALTHCARE_PROJECTS,
  ...(OPTIONAL_PERSONAL_PROJECT ? [OPTIONAL_PERSONAL_PROJECT] : []),
].filter((project) => project.visible);
