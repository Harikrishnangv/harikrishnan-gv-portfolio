import { SkillGroup } from '@core/models/portfolio.model';

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    id: 'backend-apis',
    category: 'Backend & APIs',
    description:
      'Designing clean, maintainable enterprise services and RESTful contracts using Java and Spring Boot.',
    items: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'OOP'],
  },
  {
    id: 'data-persistence',
    category: 'Data & Persistence',
    description:
      'Transactional relational modeling paired with document storage and performance-tuned queries.',
    items: ['MySQL', 'MongoDB', 'Spring Data JPA', 'Hibernate', 'SQL'],
  },
  {
    id: 'security-delivery',
    category: 'Security, Cloud & Craft',
    description:
      'Stateless authentication, third-party integrations, containerized delivery, and Agile collaboration.',
    items: [
      'Spring Security',
      'JWT',
      'Docker',
      'CI/CD',
      'Git & GitHub',
      'Postman',
      'Jira',
      'Angular (Basic)',
    ],
  },
];
