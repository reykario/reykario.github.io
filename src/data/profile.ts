// Edit this file to update everything about you on the site.
export const profile = {
  name: 'Reynald Karisma',
  initials: 'RK',
  title: 'Software Engineer',
  tagline: 'Software engineer · 9 years building reliable systems',
  bio: 'I design and ship backend services and web products. I care about simple architecture, good developer experience, and software that keeps working at 3am.',
  location: 'Your city, Country',
  links: {
    github: 'https://github.com/reykario',
    linkedin: 'https://www.linkedin.com/in/your-handle',
    email: 'mailto:you@example.com',
    resume: '/resume.pdf',
  },
  now: 'Leading platform work at Company C and writing about the lessons along the way.',
  // Shown as "In my hand right now" on the home page. Replace with what's true for you.
  nowItems: [
    { label: 'Building', value: 'Platform tooling at work' },
    { label: 'Listening', value: 'Bach, Goldberg Variations' },
    { label: 'Playing', value: 'Tuning a new card-game deck' },
  ],
};

export const experience = [
  {
    role: 'Senior Software Engineer',
    company: 'Company C',
    period: '2022 – now',
    summary: 'Lead engineer on the platform team. Replace with what you owned and its impact.',
  },
  {
    role: 'Software Engineer',
    company: 'Company B',
    period: '2019 – 2022',
    summary: 'Built and scaled core services. Replace with a concrete result.',
  },
  {
    role: 'Software Engineer',
    company: 'Company A',
    period: '2017 – 2019',
    summary: 'Started here shipping full-stack features. Replace with a highlight.',
  },
];

export const skills: Record<string, string[]> = {
  Languages: ['TypeScript', 'Go', 'Python', 'SQL'],
  Backend: ['Node.js', 'PostgreSQL', 'Redis', 'Kafka'],
  Frontend: ['React', 'Astro', 'CSS'],
  Infrastructure: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
};

export const projects = [
  {
    name: 'Project one',
    description: 'One-line impact summary of what it does and why it matters.',
    tech: ['Go', 'PostgreSQL'],
    url: 'https://github.com/reykario',
    featured: true,
  },
  {
    name: 'Project two',
    description: 'One-line impact summary of what it does and why it matters.',
    tech: ['TypeScript', 'AWS'],
    url: 'https://github.com/reykario',
    featured: true,
  },
  {
    name: 'Project three',
    description: 'A smaller side project or open-source contribution.',
    tech: ['Python'],
    url: 'https://github.com/reykario',
    featured: false,
  },
];
