import { ProjectCaseStudy, ProjectFilterTag } from '@core/models/portfolio.model';

export const PROJECT_FILTER_TAGS: readonly ProjectFilterTag[] = [
  'Java',
  'Spring Boot',
  'Microservices',
  'REST APIs',
  'Database',
  'Authentication',
  'Integrations',
  'CRM',
  'E-commerce',
];

export const PROJECTS_DATA: readonly ProjectCaseStudy[] = [
  {
    id: 'healthcare-crm',
    slug: 'healthcare-crm-platform',
    title: 'Healthcare CRM Platform',
    category: 'CRM',
    summary:
      'A microservices-based CRM application for managing healthcare provider accounts, orders, and communication workflows.',
    overview:
      'Microservices-based healthcare CRM platform managing healthcare provider accounts, orders, automated email/SMS communication workflows, dashboards, reports, and Excel exports.',
    businessContext:
      'Healthcare operations require dependable provider account workflows, scheduled multi-channel communication, secure JWT-authenticated APIs, and responsive reporting across MySQL and MongoDB.',
    techStack: [
      'Java',
      'Spring Boot',
      'Microservices',
      'Spring Data JPA',
      'Spring Security',
      'JWT',
      'MySQL',
      'MongoDB',
      'Angular',
      'Docker',
    ],
    tags: [
      'Java',
      'Spring Boot',
      'Microservices',
      'REST APIs',
      'Database',
      'Authentication',
      'Integrations',
      'CRM',
    ],
    responsibilities: [
      'Developed and maintained Spring Boot microservices, implementing JWT-based authentication and secure API access.',
      'Built email and SMS workflows with templates, scheduling, and automated campaigns.',
      'Supported database migration from MySQL to MongoDB and optimized queries for performance.',
      'Enhanced CRM dashboards, reports, and Excel exports while fixing application defects.',
      'Contributed to Angular frontend enhancements and integrated them with backend REST APIs.',
    ],
    challenges: [
      'Migrating selected CRM data flows from MySQL to MongoDB while preserving query performance and consistency.',
      'Coordinating scheduled email/SMS campaign templates reliably across microservices.',
      'Generating accurate CRM reports and Excel exports alongside production defect resolution.',
    ],
    solutions: [
      'Structured Spring Boot microservices with stateless JWT authentication and role-scoped Spring Security filters.',
      'Supported MySQL-to-MongoDB migration scripts and tuned queries for faster dashboard and reporting reads.',
      'Integrated Angular frontend enhancements cleanly with validated backend REST APIs.',
    ],
    contributions: [
      'Spring Boot microservices & JWT authentication',
      'Email/SMS campaign workflows, templates & scheduling',
      'MySQL-to-MongoDB migration, dashboards & Excel exports',
    ],
    architectureIllustrative: true,
    architectureNote:
      'Interactive layer view representing the verified Healthcare CRM stack and backend workflow.',
    architectureNodes: [
      {
        id: 'crm-frontend',
        label: 'Frontend',
        layer: 'Presentation Layer',
        purpose:
          'Delivers CRM dashboards, record views, and operational forms that consume versioned backend REST endpoints.',
        technologies: ['Angular (Basic)', 'HTML', 'CSS', 'REST Client'],
        dataFlow:
          'Sends authenticated JSON requests over HTTPS and renders validated server responses.',
        contribution:
          'Contributed to Angular frontend enhancements and integrated them with backend REST APIs.',
        concepts: ['Contract-first APIs', 'DTO Serialization', 'HTTP Status Semantics'],
      },
      {
        id: 'crm-api',
        label: 'API Layer',
        layer: 'REST Controllers',
        purpose:
          'Exposes structured REST endpoints, validates incoming request DTOs, and normalizes error payloads.',
        technologies: ['Spring Web MVC', 'Bean Validation', 'REST APIs'],
        dataFlow: 'Validates headers and request bodies before delegating to domain service beans.',
        contribution:
          'Implemented controller endpoints, request/response DTO mappings, and Excel export endpoints.',
        concepts: ['RESTful Resource Modeling', 'Input Validation', 'Global Exception Handling'],
      },
      {
        id: 'crm-auth',
        label: 'Authentication',
        layer: 'Security Boundary',
        purpose:
          'Verifies stateless bearer tokens and enforces role-based access rules prior to business logic execution.',
        technologies: ['Spring Security', 'JWT'],
        dataFlow:
          'Intercepts requests in the security filter chain, validates token signatures, and populates SecurityContext.',
        contribution:
          'Implemented JWT-based authentication and role-scoped Spring Security access controls.',
        concepts: ['Stateless JWT', 'Security Filter Chain', 'RBAC'],
      },
      {
        id: 'crm-services',
        label: 'Spring Boot Services',
        layer: 'Domain & Business Logic',
        purpose:
          'Encapsulates CRM rules, scheduled email/SMS campaigns, and transactional orchestration across repositories.',
        technologies: ['Java', 'Spring Boot', 'Microservices'],
        dataFlow:
          'Coordinates transactional operations, invokes integration adapters, and maps domain entities to DTOs.',
        contribution:
          'Developed and maintained Spring Boot microservices for provider accounts, orders, and campaigns.',
        concepts: ['Service Layer Isolation', 'ACID Transactions', 'Dependency Injection'],
      },
      {
        id: 'crm-data-access',
        label: 'Data Access',
        layer: 'ORM & Repositories',
        purpose:
          'Provides type-safe persistence queries, entity relationships, and pagination across relational and document stores.',
        technologies: ['Spring Data JPA', 'Hibernate'],
        dataFlow:
          'Translates service queries into parameterized SQL/document operations with managed entity states.',
        contribution:
          'Wrote repository queries, entity mappings, and query optimizations for CRM dashboards.',
        concepts: ['ORM Mapping', 'Query Tuning', 'Repository Pattern'],
      },
      {
        id: 'crm-database',
        label: 'Database',
        layer: 'Storage Engine',
        purpose:
          'Persists structured customer/operational tables in MySQL alongside migrated document records in MongoDB.',
        technologies: ['MySQL', 'MongoDB', 'SQL'],
        dataFlow: 'Stores committed relational transactions and indexed document payloads.',
        contribution:
          'Supported database migration from MySQL to MongoDB and optimized queries for performance.',
        concepts: ['Relational Normalization', 'Indexing', 'Polyglot Persistence'],
      },
      {
        id: 'crm-integrations',
        label: 'External Integrations',
        layer: 'Third-Party Adapters',
        purpose:
          'Connects CRM workflows with external email, SMS, and provider notification channels.',
        technologies: ['REST Clients', 'SMS/Email APIs', 'JSON'],
        dataFlow:
          'Dispatches scheduled campaign templates with timeouts and tracks delivery status callbacks.',
        contribution:
          'Built email and SMS workflows with templates, scheduling, and automated campaigns.',
        concepts: ['Adapter Pattern', 'Template Scheduling', 'Timeout Hygiene'],
      },
    ],
  },
  {
    id: 'healthcare-ecommerce',
    slug: 'healthcare-ecommerce-platform',
    title: 'Healthcare E-commerce Platform',
    category: 'E-commerce',
    summary:
      'An e-commerce platform supporting web store and mobile application workflows across products, orders, payments, referrals, bundles, and invoices.',
    overview:
      'Healthcare e-commerce backend supporting web store and mobile application journeys across product catalog, order lifecycle, payments, referrals, bundles, invoices, and product image management.',
    businessContext:
      'Healthcare e-commerce platforms demand reliable REST APIs for multi-feature commerce workflows, secure payment verification, and consistent containerized delivery.',
    techStack: ['Java', 'Hibernate', 'MySQL', 'REST APIs', 'Docker', 'CI/CD'],
    tags: [
      'Java',
      'Spring Boot',
      'Microservices',
      'REST APIs',
      'Database',
      'Authentication',
      'Integrations',
      'E-commerce',
    ],
    responsibilities: [
      'Developed and maintained REST APIs for product, order, payment, referral, bundle, and invoice features.',
      'Implemented business workflows and product image management functionality.',
      'Improved payment security through webhook verification and OTP validation.',
      'Resolved application issues, improved performance, and supported Docker and CI/CD deployments.',
    ],
    challenges: [
      'Ensuring payment security across asynchronous gateway callbacks and sensitive checkout actions.',
      'Maintaining consistent business rules across bundles, referrals, orders, and invoice generation.',
      'Improving response performance while supporting web store and mobile API consumers.',
    ],
    solutions: [
      'Strengthened payment verification with signed webhook checks and OTP validation workflows.',
      'Implemented clean REST endpoints and Hibernate/MySQL persistence for products, bundles, referrals, and invoices.',
      'Resolved defects, tuned queries, and supported containerized Docker and CI/CD deployments.',
    ],
    contributions: [
      'Product, order, payment, referral, bundle & invoice REST APIs',
      'Webhook verification, OTP validation & image management',
      'Performance fixes, Docker & CI/CD deployment support',
    ],
    architectureIllustrative: true,
    architectureNote:
      'Interactive layer view representing the verified Healthcare E-commerce stack and backend workflow.',
    architectureNodes: [
      {
        id: 'ecom-frontend',
        label: 'Frontend',
        layer: 'Web & Mobile Clients',
        purpose:
          'Provides product discovery, bundle selection, checkout, referral, and invoice views across web and mobile apps.',
        technologies: ['Web Store', 'Mobile APIs', 'HTTPS'],
        dataFlow:
          'Submits cart, OTP, and checkout requests and reacts to confirmed payment/order status responses.',
        contribution:
          'Maintained clean REST contracts consumed reliably by both web store and mobile clients.',
        concepts: ['Checkout State UX', 'API Contract Versioning'],
      },
      {
        id: 'ecom-api',
        label: 'API Layer',
        layer: 'REST Controllers',
        purpose:
          'Routes product, order, payment, referral, bundle, and invoice requests with strict schema validation.',
        technologies: ['Java', 'REST APIs', 'JSON'],
        dataFlow:
          'Parses request DTOs, enforces request validation, and returns standardized API envelopes.',
        contribution:
          'Developed and maintained REST APIs for product, order, payment, referral, bundle, and invoice features.',
        concepts: ['Endpoint Versioning', 'Validation Constraints', 'Controller Advice'],
      },
      {
        id: 'ecom-auth',
        label: 'Authentication',
        layer: 'Identity & OTP Verification',
        purpose:
          'Protects customer accounts, checkout actions, and payment confirmations with token and OTP checks.',
        technologies: ['Spring Security', 'JWT', 'OTP Validation'],
        dataFlow:
          'Authenticates user context and validates OTP challenges on sensitive payment/account actions.',
        contribution: 'Improved payment security through webhook verification and OTP validation.',
        concepts: ['OTP Verification', 'Resource Ownership Checks', 'Stateless Sessions'],
      },
      {
        id: 'ecom-services',
        label: 'Spring Boot Services',
        layer: 'Commerce Domain Services',
        purpose:
          'Executes pricing checks, bundle rules, referral logic, invoice generation, and image workflows.',
        technologies: ['Java', 'Spring Boot', 'Microservices'],
        dataFlow:
          'Validates order state transitions, coordinates payment initiation, and updates fulfillment status.',
        contribution:
          'Implemented business workflows, product image management, and application performance fixes.',
        concepts: ['Idempotent State Machines', 'Service Boundaries', 'Transactional Integrity'],
      },
      {
        id: 'ecom-data-access',
        label: 'Data Access',
        layer: 'Persistence Abstraction',
        purpose:
          'Handles entity persistence, relational consistency, and query performance for commerce records.',
        technologies: ['Hibernate', 'Spring Data JPA'],
        dataFlow:
          'Executes repository transactions against relational tables and updates order/invoice audit trails.',
        contribution:
          'Built and refined Hibernate queries and schema updates supporting new commerce requirements.',
        concepts: ['JPA Transactions', 'Entity Lifecycle', 'Query Optimization'],
      },
      {
        id: 'ecom-database',
        label: 'Database',
        layer: 'Transactional Store',
        purpose:
          'Stores structured products, bundles, orders, referrals, invoices, and payment logs reliably in MySQL.',
        technologies: ['MySQL', 'SQL'],
        dataFlow:
          'Commits durable order transactions and maintains indexed lookup tables for fast retrieval.',
        contribution:
          'Authored SQL queries, verified foreign-key integrity, and resolved data anomalies.',
        concepts: ['ACID Compliance', 'Foreign Key Integrity', 'Indexed Lookups'],
      },
      {
        id: 'ecom-integrations',
        label: 'External Integrations',
        layer: 'Payments, Payouts & Tracking',
        purpose:
          'Integrates payment gateways, signed webhooks, payouts, SMS notifications, and shipment tracking.',
        technologies: ['Payment Gateways', 'Webhooks', 'SMS & Shipment APIs'],
        dataFlow:
          'Creates payment intents, verifies signed webhook notifications, and reconciles order statuses.',
        contribution:
          'Integrated payment gateways and third-party services for payouts, SMS, and shipment tracking.',
        concepts: ['Webhook Signature Verification', 'Payment Reconciliation', 'Docker & CI/CD'],
      },
    ],
  },
];
