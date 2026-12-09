import { WorkflowStage } from '@core/models/portfolio.model';

export const ENGINEERING_WORKFLOW_STAGES: readonly WorkflowStage[] = [
  {
    id: 'requirements',
    order: 1,
    title: 'Requirement Understanding',
    summary:
      'Breaking down product user stories, edge cases, and integration constraints before writing implementation code.',
    myContribution:
      'Review Jira tickets and functional specs with leads and product stakeholders, clarifying API inputs, failure states, and acceptance criteria.',
    teamContext:
      'Collaborative sprint refinement alongside product owners, frontend engineers, and QA.',
    artifacts: ['Clarified edge cases', 'Acceptance criteria checklist', 'API contract notes'],
  },
  {
    id: 'design',
    order: 2,
    title: 'Design',
    summary:
      'Structuring endpoint contracts, DTO schemas, relational/document models, and service boundaries.',
    myContribution:
      'Draft REST resource paths, request/response DTO structures, and table/collection relationships within existing module conventions.',
    teamContext: 'Peer reviews with senior backend engineers to align on architectural patterns.',
    artifacts: ['Endpoint specifications', 'Schema & entity design', 'Error contract definitions'],
  },
  {
    id: 'backend-dev',
    order: 3,
    title: 'Backend Development',
    summary:
      'Writing clean, maintainable Java and Spring Boot services following OOP and layered architecture principles.',
    myContribution:
      'Implement controllers, service-layer business rules, validation constraints, and Spring Security authorization checks.',
    teamContext: 'Version-controlled feature branches reviewed via Git/GitHub pull requests.',
    artifacts: ['Spring Boot services', 'Validated DTOs', 'Clean PR diffs'],
  },
  {
    id: 'api-integration',
    order: 4,
    title: 'API Integration',
    summary:
      'Connecting internal services with payment gateways and external third-party platforms safely.',
    myContribution:
      'Build integration adapters, configure timeouts, handle webhook callbacks, and verify payloads in Postman.',
    teamContext: 'Coordinated with external sandbox environments and frontend consumers.',
    artifacts: ['Postman collections', 'Webhook handlers', 'Integration adapter classes'],
  },
  {
    id: 'db-ops',
    order: 5,
    title: 'Database Operations',
    summary:
      'Managing reliable persistence across MySQL and MongoDB using Hibernate and Spring Data JPA.',
    myContribution:
      'Author entity mappings, repository queries, schema adjustments, and transactional guards to protect data integrity.',
    teamContext: 'Aligned with shared staging/production database migration practices.',
    artifacts: ['JPA repositories', 'Indexed SQL queries', 'Transactional boundaries'],
  },
  {
    id: 'testing',
    order: 6,
    title: 'Testing',
    summary:
      'Validating happy paths, authorization boundaries, and failure edge cases prior to release.',
    myContribution:
      'Verify API behavior via Postman test suites, inspect edge-case responses, and resolve defects flagged during QA cycles.',
    teamContext:
      'Partnering closely with QA engineers for integration and regression verification.',
    artifacts: ['Verified API payloads', 'Edge-case validation', 'Defect fixes'],
  },
  {
    id: 'deployment',
    order: 7,
    title: 'Deployment',
    summary: 'Shipping consistent builds through Docker containers and automated CI/CD pipelines.',
    myContribution:
      'Support Dockerized builds, environment configuration hygiene, and CI/CD release verification.',
    teamContext: 'Executed within shared team release pipelines and environment governance.',
    artifacts: ['Dockerized artifacts', 'Environment config checks', 'Release readiness'],
  },
  {
    id: 'maintenance',
    order: 8,
    title: 'Maintenance',
    summary:
      'Keeping production systems dependable through structured debugging, monitoring, and iterative fixes.',
    myContribution:
      'Investigate production logs, reproduce reported issues locally, ship targeted patches, and prevent regressions.',
    teamContext: 'Ongoing Agile support alongside engineering and operations teammates.',
    artifacts: ['Root-cause analysis', 'Targeted hotfixes', 'Stability improvements'],
  },
];
