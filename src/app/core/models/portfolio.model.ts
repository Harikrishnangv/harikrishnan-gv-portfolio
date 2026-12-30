export type ThemeMode = 'dark' | 'light';

export type ProjectFilterTag =
  | 'Java'
  | 'Spring Boot'
  | 'Microservices'
  | 'REST APIs'
  | 'Database'
  | 'Authentication'
  | 'Integrations'
  | 'CRM'
  | 'E-commerce';

export interface ProfileData {
  readonly brand: string;
  readonly fullName: string;
  readonly title: string;
  readonly tagline: string;
  readonly heroHeadline: string;
  readonly heroStatement: string;
  readonly heroSupporting: string;
  readonly heroExploringLabel: string;
  readonly heroExploringTopics: string;
  readonly location: string;
  readonly shortLocation: string;
  readonly portraitSrc: string;
  readonly portraitSrcset: string;
  readonly portraitSizes: string;
  readonly portraitWidth: number;
  readonly portraitHeight: number;
  readonly resumePdfPath: string;
  readonly resumeDownloadFilename: string;
  readonly resumeAvailable: boolean;
  readonly email: string;
  readonly phone: string;
  readonly linkedinUrl: string;
  readonly githubUrl: string;
}

export interface HeroActionLabels {
  readonly viewProjects: string;
  readonly copyEmail: string;
  readonly copyEmailDone: string;
  readonly downloadResume: string;
  readonly sectionNavAriaLabel: string;
  readonly techListAriaLabel: string;
  readonly proofListAriaLabel: string;
  readonly jumpPrefix: string;
}

export interface HeroProofItem {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly meta?: string;
}

export interface HeroSectionDot {
  readonly id: string;
  readonly label: string;
}

export interface HeroQuickLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export interface WorkSectionHeader {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
}

export interface ProjectLinks {
  readonly badgeLabel?: string;
  readonly githubUrl?: string;
  readonly liveDemoUrl?: string;
}

export interface ProjectArchitectureFlow {
  readonly note: string;
  readonly steps: readonly string[];
}

export interface Project {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly summary: string;
  readonly role: string;
  readonly bullets: readonly string[];
  readonly tags: readonly string[];
  readonly links: ProjectLinks;
  readonly architecture: ProjectArchitectureFlow;
  readonly visible: boolean;
}

export interface ExperienceItem {
  readonly id: string;
  readonly company: string;
  readonly designation: string;
  readonly startDate: string;
  readonly endDate: string;
  readonly endDateVerified: boolean;
  readonly location: string;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly technologies: readonly string[];
}

export interface ArchitectureNode {
  readonly id: string;
  readonly label: string;
  readonly layer: string;
  readonly purpose: string;
  readonly technologies: readonly string[];
  readonly dataFlow: string;
  readonly contribution: string;
  readonly concepts: readonly string[];
}

export interface ProjectCaseStudy {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly category: 'CRM' | 'E-commerce';
  readonly summary: string;
  readonly overview: string;
  readonly businessContext: string;
  readonly techStack: readonly string[];
  readonly tags: readonly ProjectFilterTag[];
  readonly responsibilities: readonly string[];
  readonly challenges: readonly string[];
  readonly solutions: readonly string[];
  readonly contributions: readonly string[];
  readonly architectureIllustrative: boolean;
  readonly architectureNote: string;
  readonly architectureNodes: readonly ArchitectureNode[];
}

export interface EngineeringLabModule {
  readonly id: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly illustrativeNote: string;
  readonly explanation: readonly string[];
  readonly codeLanguage: 'java' | 'json' | 'sql';
  readonly codeTitle: string;
  readonly codeSnippet: string;
  readonly requestSample: {
    readonly method: 'GET' | 'POST' | 'PUT';
    readonly endpoint: string;
    readonly headers: Readonly<Record<string, string>>;
    readonly body?: string;
  };
  readonly responseSample: {
    readonly status: number;
    readonly statusText: string;
    readonly latencyLabel: string;
    readonly body: string;
  };
  readonly flowSteps: readonly string[];
}

export interface WorkflowStage {
  readonly id: string;
  readonly order: number;
  readonly title: string;
  readonly summary: string;
  readonly myContribution: string;
  readonly teamContext: string;
  readonly artifacts: readonly string[];
}

export interface SkillGroup {
  readonly id: string;
  readonly category: string;
  readonly description: string;
  readonly items: readonly string[];
}

export interface EducationItem {
  readonly id: string;
  readonly degree: string;
  readonly institution: string;
  readonly university: string;
  readonly period: string;
  readonly location: string;
  readonly scoreLabel?: string;
  readonly cgpa: string | null;
  readonly cgpaNote: string;
}

export interface CertificationItem {
  readonly id: string;
  readonly title: string;
  readonly issuer: string;
  readonly issuedDate: string;
  readonly credentialId?: string;
  readonly verified: boolean;
}

export type CommandGroup =
  'Sections' | 'Projects' | 'Skills & Tech' | 'Experience' | 'Actions' | 'Links';

export interface CommandItem {
  readonly id: string;
  readonly label: string;
  readonly subtitle: string;
  readonly group: CommandGroup;
  readonly keywords: readonly string[];
  readonly shortcut?: string;
  readonly actionType: 'route' | 'scroll' | 'external' | 'action';
  readonly target: string;
}

export interface HighlightSegment {
  readonly text: string;
  readonly matched: boolean;
}

export interface ContactSubmission {
  readonly name: string;
  readonly email: string;
  readonly subject: string;
  readonly message: string;
}
