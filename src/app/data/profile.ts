/** All of the site's content lives here, so updating the portfolio means editing one file. */

export type Focus = 'software' | 'data';

export interface Job {
  company: string;
  title: string;
  dates: string;
  note?: string;
  points: string[];
  tools: string[];
}

export interface Project {
  name: string;
  summary: string;
  points: string[];
  tools: string[];
  focus: Focus;
  inProgress?: boolean;
  /** Shows the anomaly detection demo under this project. */
  hasDemo?: boolean;
  /** Only add a link once the page behind it is public. */
  repo?: string;
  live?: string;
}

export interface SkillGroup {
  name: string;
  focus: Focus;
  skills: string[];
}

export const LINKS = {
  email: 'priyankamaroti04@gmail.com',
  phone: '+918945523084',
  linkedin: 'https://www.linkedin.com/in/priyanka-maroti-btech/',
  github: 'https://github.com/priyankamaroti',
};

export const INTRO: Record<Focus, { role: string; line: string }> = {
  software: {
    role: 'Software developer',
    line: 'I build software people can rely on, from the interface to the data behind it.',
  },
  data: {
    role: 'Developer and data analyst',
    line: 'I clean, check and model data, then build the screens that show it.',
  },
};

export const SECTIONS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export const JOBS: Job[] = [
  {
    company: 'Unifive Technology',
    title: 'Software Developer Intern',
    dates: 'Oct 2026 to present',
    note: 'Working on AI Kaksha, a school management platform.',
    points: [
      'Build and maintain reusable UI components in Angular and TypeScript.',
      'Develop backend features with Firebase Firestore that store and retrieve data for the live platform.',
      'Raise pull requests for new features, UI improvements and defect fixes, and take them through team code review.',
      'Design and build new UI modules with the team, keeping layout and shared components consistent.',
      'Debug interface defects and update existing components as requirements change.',
    ],
    tools: ['Angular', 'TypeScript', 'Firebase Firestore', 'Git', 'Code review'],
  },
  {
    company: 'Osmosys Software Solution',
    title: 'Product Operations',
    dates: 'Jun 2026 to Sep 2026',
    points: [
      'Analyzed workflows and application data across 7+ product modules to find gaps affecting reporting accuracy and stability.',
      'Tracked and documented 50+ defects, working with product managers and developers on root causes and fixes.',
      'Tested reports, CSV exports and configurations before results reached stakeholders.',
    ],
    tools: ['Software testing', 'Defect tracking', 'Root cause analysis'],
  },
  {
    company: 'Knowfinity Academy LLP',
    title: 'Associate',
    dates: 'Aug 2025 to May 2026',
    points: [
      'Analyzed workforce data in Excel to identify trends and KPIs, and presented recommendations to leadership.',
      'Built and maintained recurring performance reports with stakeholders from several teams.',
    ],
    tools: ['Excel', 'KPI reporting'],
  },
  {
    company: 'IIT Guwahati',
    title: 'Data Science Intern',
    dates: 'May 2025 to Jun 2025',
    points: [
      'Built and validated machine learning models in Python on large structured datasets, reaching 89% prediction accuracy.',
      'Automated data cleaning and transformation, reducing preprocessing errors by 28%.',
    ],
    tools: ['Python', 'Pandas', 'Scikit-learn'],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Device health telemetry pipeline and dashboard',
    summary:
      'Collects CPU, memory, battery and disk readings from devices, then flags the ones that look wrong.',
    points: [
      'A Python pipeline cleans, validates, transforms and stores each reading in SQL.',
      'Six SQL queries produce the metrics, and 50 pytest tests run on every push with GitHub Actions.',
      'An Ionic and Angular dashboard on Firestore streams live readings and marks anomalies with a rolling z-score.',
      'Tuning the detection on simulated faults raised precision from 37% to 97% while keeping 96% recall.',
    ],
    tools: ['Python', 'SQL', 'pytest', 'Angular', 'Ionic', 'Firebase'],
    focus: 'software',
    hasDemo: true,
    repo: 'https://github.com/priyankamaroti/device-health-telemetry',
    live: 'https://device-health-a145e.web.app/',
  },
  {
    name: 'This portfolio',
    summary: 'The site you are reading, built as a small Angular application.',
    points: [
      'Standalone components, signals and a typed content file.',
      'Unit tests cover the anomaly check and the page content.',
      'GitHub Actions builds and tests it on every push, and it is hosted on Firebase.',
    ],
    tools: ['Angular', 'TypeScript', 'Tailwind CSS', 'Firebase', 'GitHub Actions'],
    focus: 'software',
    repo: 'https://github.com/priyankamaroti/priyanka-portfolio',
  },
  {
    name: 'Obesity risk prediction',
    summary: 'Compares machine learning models to see which best predicts obesity risk.',
    points: [
      'Gradient Boosting and Random Forest models, reaching 96.4% accuracy.',
      'A 20% improvement in F1-score across the benchmarks.',
      'A command-line tool that explains the results to non-technical users.',
    ],
    tools: ['Python', 'Scikit-learn'],
    focus: 'data',
  },
];

export const SKILLS: SkillGroup[] = [
  {
    name: 'Web development',
    focus: 'software',
    skills: ['Angular', 'TypeScript', 'JavaScript', 'Ionic', 'HTML', 'CSS', 'Firebase Firestore'],
  },
  {
    name: 'Programming',
    focus: 'software',
    skills: [
      'Python',
      'Java',
      'C',
      'Object-oriented programming',
      'Data structures and algorithms',
    ],
  },
  {
    name: 'Testing and delivery',
    focus: 'software',
    skills: [
      'pytest',
      'Unit testing',
      'Debugging',
      'Root cause analysis',
      'Git',
      'Code review',
      'Jira',
    ],
  },
  {
    name: 'Data',
    focus: 'data',
    skills: ['SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'Power BI', 'Excel'],
  },
];

export interface Certificate {
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    name: 'Complete Data Analyst Bootcamp From Basics To Advanced',
    issuer: 'Udemy',
    date: 'Jan 2027',
    link: 'https://www.udemy.com/certificate/UC-cc0e3aa9-8cdb-498e-ba42-abbb71461b89/',
  },
  {
    name: 'SQL (Intermediate)',
    issuer: 'HackerRank',
    date: 'Jan 2027',
    link: 'https://www.hackerrank.com/certificates/iframe/8bdf8f7bba39',
  },
  {
    name: 'Software Engineer',
    issuer: 'HackerRank',
    date: 'Dec 2026',
    link: 'https://www.hackerrank.com/certificates/iframe/bb291e7bc6b4',
  },
];

/** Moves items for the chosen focus to the front and keeps the order otherwise. */
export function byFocus<T extends { focus: Focus }>(items: T[], focus: Focus): T[] {
  return [
    ...items.filter((item) => item.focus === focus),
    ...items.filter((item) => item.focus !== focus),
  ];
}
