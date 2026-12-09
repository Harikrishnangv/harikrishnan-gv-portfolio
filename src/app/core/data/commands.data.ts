import { SITE_LOCATION } from '@core/config/site.config';
import { CommandItem } from '@core/models/portfolio.model';
import { EXPERIENCE_DATA } from './experience.data';
import { PROFILE_DATA } from './profile.data';
import { SKILL_GROUPS } from './skills.data';
import { WORK_PROJECTS } from './work-projects.data';

export function buildCommandItems(): readonly CommandItem[] {
  const sectionCommands: CommandItem[] = [
    {
      id: 'sec-home',
      label: 'Home / Intro',
      subtitle: 'Backend overview, production highlights, and core Java stack',
      group: 'Sections',
      keywords: ['home', 'hero', 'top', 'harikrishnan', 'intro'],
      actionType: 'scroll',
      target: 'hero',
    },
    {
      id: 'sec-work',
      label: 'Selected Work',
      subtitle: 'Healthcare CRM and E-commerce backend projects',
      group: 'Sections',
      keywords: [
        'work',
        'projects',
        'java',
        'spring boot',
        'microservices',
        'jwt',
        'hibernate',
        'mysql',
        'rest api',
        'payment',
        'crm',
        'e-commerce',
        'docker',
      ],
      actionType: 'scroll',
      target: 'work',
    },
    {
      id: 'sec-experience',
      label: 'Experience & Education',
      subtitle: 'Zoondia Software Pvt. Ltd. tenure & B.E. CSE (8.05/10 CGPA)',
      group: 'Sections',
      keywords: ['experience', 'timeline', 'zoondia', 'education', 'cgpa', '8.05'],
      actionType: 'scroll',
      target: 'experience',
    },
    {
      id: 'sec-about',
      label: 'Capabilities & Stack',
      subtitle: 'Java, Spring Boot, MySQL, MongoDB, security, and CI/CD stack',
      group: 'Sections',
      keywords: ['about', 'skills', 'capabilities', 'stack', 'java'],
      actionType: 'scroll',
      target: 'about',
    },
    {
      id: 'sec-contact',
      label: 'Direct Contact',
      subtitle: 'Email, phone, inquiry form, and LinkedIn contact details',
      group: 'Sections',
      keywords: [
        'contact',
        'email',
        'hire',
        'message',
        SITE_LOCATION.toLowerCase(),
        'kanniyakumari',
      ],
      actionType: 'scroll',
      target: 'contact',
    },
  ];

  const projectCommands: CommandItem[] = WORK_PROJECTS.map((project) => ({
    id: `proj-${project.id}`,
    label: project.title,
    subtitle: project.summary,
    group: 'Projects',
    keywords: [
      project.title,
      project.summary,
      project.role,
      project.categoryLabel,
      ...project.bullets,
      ...project.tags,
      'java',
      'spring boot',
      'microservices',
      'jwt',
      'hibernate',
      'mysql',
      'rest api',
      'payment',
      'crm',
      'e-commerce',
      'docker',
    ],
    actionType: 'scroll',
    target: 'work',
  }));

  const experienceCommands: CommandItem[] = EXPERIENCE_DATA.map((exp) => ({
    id: `exp-${exp.id}`,
    label: `${exp.designation} — ${exp.company}`,
    subtitle: `${exp.startDate} – ${exp.endDate} · ${exp.location}`,
    group: 'Experience',
    keywords: [exp.company, exp.designation, exp.location, ...exp.technologies],
    actionType: 'scroll',
    target: 'experience',
  }));

  const skillCommands: CommandItem[] = SKILL_GROUPS.flatMap((group) =>
    group.items.map((item) => ({
      id: `skill-${group.id}-${item.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
      label: item,
      subtitle: `${group.category} · Core Engineering Stack`,
      group: 'Skills & Tech' as const,
      keywords: [item, group.category, group.description],
      actionType: 'scroll' as const,
      target: 'about',
    })),
  );

  const actionCommands: CommandItem[] = [
    {
      id: 'act-copy-email',
      label: 'Copy email',
      subtitle: `Copy ${PROFILE_DATA.email} to clipboard`,
      group: 'Actions',
      keywords: ['copy', 'email', 'clipboard', PROFILE_DATA.email],
      actionType: 'action',
      target: 'copy-email',
    },
    {
      id: 'act-resume',
      label: 'Download resume',
      subtitle: `Download ${PROFILE_DATA.resumeDownloadFilename}`,
      group: 'Actions',
      keywords: ['resume', 'cv', 'pdf', 'download'],
      actionType: 'action',
      target: 'resume',
    },
    ...(PROFILE_DATA.linkedinUrl
      ? [
          {
            id: 'act-linkedin',
            label: 'Open LinkedIn',
            subtitle: PROFILE_DATA.linkedinUrl,
            group: 'Actions' as const,
            keywords: ['linkedin', 'social', 'profile', 'open'],
            actionType: 'external' as const,
            target: PROFILE_DATA.linkedinUrl,
          },
        ]
      : []),
  ];

  const linkCommands: CommandItem[] = [];
  if (PROFILE_DATA.githubUrl) {
    linkCommands.push({
      id: 'link-github',
      label: 'GitHub Profile',
      subtitle: PROFILE_DATA.githubUrl,
      group: 'Links',
      keywords: ['github', 'code', 'repositories'],
      actionType: 'external',
      target: PROFILE_DATA.githubUrl,
    });
  }

  return [
    ...sectionCommands,
    ...projectCommands,
    ...experienceCommands,
    ...skillCommands,
    ...actionCommands,
    ...linkCommands,
  ];
}
