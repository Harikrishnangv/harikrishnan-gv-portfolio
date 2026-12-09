import { CertificationItem, EducationItem } from '@core/models/portfolio.model';

export const EDUCATION_DATA: readonly EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'B.E. Computer Science and Engineering',
    institution: 'RVS Technical Campus, Coimbatore',
    university: 'Anna University',
    period: '2021 – 2025',
    location: 'Coimbatore, Tamil Nadu',
    scoreLabel: 'Official CGPA',
    cgpa: '8.05/10',
    cgpaNote: 'Verified official CGPA.',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Vivekananda Matric Hr Sec School',
    university: 'State Board of Tamil Nadu',
    period: '2020 – 2021',
    location: 'Kanniyakumari, Tamil Nadu',
    scoreLabel: 'Percentage',
    cgpa: '86%',
    cgpaNote: 'Verified from academic record.',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Vivekananda Matric Hr Sec School',
    university: 'State Board of Tamil Nadu',
    period: '2018 – 2019',
    location: 'Kanniyakumari, Tamil Nadu',
    scoreLabel: 'Percentage',
    cgpa: '82%',
    cgpaNote: 'Verified from academic record.',
  },
];

export const CERTIFICATIONS_DATA: readonly CertificationItem[] = [];
