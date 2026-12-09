import { ExperienceItem } from '@core/models/portfolio.model';

export const EXPERIENCE_DATA: readonly ExperienceItem[] = [
  {
    id: 'zoondia-jse',
    company: 'Zoondia Software Pvt. Ltd.',
    designation: 'Junior Software Engineer',
    startDate: 'July 2025',
    endDate: 'November 2026',
    endDateVerified: true,
    location: 'Trivandrum, Kerala',
    summary:
      'Software Engineer with 1+ years of experience developing and maintaining backend services for a US-based healthcare e-commerce platform, including web store, CRM, and mobile APIs.',
    highlights: [
      'Developed and maintained backend services for a US-based healthcare e-commerce platform, including web store, CRM, and mobile APIs.',
      'Built REST APIs using Java, Spring Boot, Spring Data JPA, and Hibernate with MySQL and MongoDB.',
      'Implemented database queries and schema changes to support new business requirements.',
      'Integrated payment gateways and third-party services for payouts, SMS, and shipment tracking.',
      'Troubleshot production issues, resolved defects, and improved application performance.',
      'Collaborated with an Agile team using Jira and Git, supporting deployments through Docker and CI/CD.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Hibernate',
      'Spring Data JPA',
      'MySQL',
      'MongoDB',
      'Docker',
      'CI/CD',
      'Postman',
      'Jira',
    ],
  },
];
