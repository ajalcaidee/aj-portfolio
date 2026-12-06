export type SocialLink = {
  label: string
  href: string
  icon: 'github' | 'facebook' | 'email'
}

export type SkillGroup = {
  category: string
  skills: string[]
}
export type ProjectItem = {
  title: string
  href?: string
  description: string
  technologies: string[]
  subtitle?: string
  category?: string
  role?: string
  highlights?: string[]
  workflowStages?: string[]
  technologyGroups?: { label: string; technologies: string }[]
}

export const portfolio = {
  name: 'AJ J. Alcaide',
  role: '4th-Year BSIT Student',
  tagline: 'I build accessible, reliable, and user-focused web applications and IT solutions.',
  email: 'aj.alcaide@foundationu.com',
  contact: {
    headlineLead: 'Let’s make',
    headlineEmphasis: 'something',
    headlineEnd: 'meaningful.',
    description: 'Have an opportunity, a project idea, or a question? I’m ready to learn, collaborate, and contribute.',
    availability: 'Open to OJT, entry-level roles, and collaborative projects.',
    closing: 'I look forward to hearing from you.',
  },
  resumeHref: '/resume.pdf',
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com/ajalcaidee', icon: 'github' },
    { label: 'Facebook', href: 'https://www.facebook.com/aj.jabel.alcaide', icon: 'facebook' },
    { label: 'Email AJ', href: 'mailto:aj.alcaide@foundationu.com', icon: 'email' },
  ] satisfies SocialLink[],
  about: [
    { before: 'I’m a ', highlight: '4th-year BSIT student at Foundation University', after: ' who loves working across different areas of technology, from coding websites and applications to crafting clean UI/UX designs and configuring networks. One of my strongest traits is adaptability: I pick up new tools quickly, welcome unfamiliar tasks, and enjoy figuring out how things work.' },
    { before: 'I’m excited to gain ', highlight: 'real-world industry experience', after: ', collaborate with mentors, and add value wherever I’m needed.' },
  ],
  skills: [
    {
      category: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Responsive Design'],
    },
    {
      category: 'Backend & Data',
      skills: ['Node.js', 'REST APIs', 'SQL'],
    },
    {
      category: 'Tools & Workflow',
      skills: ['Git', 'GitHub', 'Figma', 'VS Code'],
    },
    {
      category: 'IT Foundations',
      skills: ['Technical Troubleshooting', 'Networking Fundamentals', 'Documentation'],
    },
  ] satisfies SkillGroup[],
  projects: [
    {
      title: 'TUKIB',
      subtitle: 'Institutional Research System',
      description: 'An institutional research workflow system for Foundation University that manages research submissions, ethics reviews, manuscript reviews, revisions, and publication.',
      technologies: ['PHP', 'CodeIgniter 4', 'React', 'Vite', 'Capacitor', 'MySQL', 'PDF.js', 'Copyleaks API'],
      workflowStages: ['Research submissions', 'Ethics reviews', 'Manuscript reviews', 'Revisions and publication'],
      technologyGroups: [
        { label: 'Web application', technologies: 'PHP, CodeIgniter 4, HTML5, CSS3, JavaScript, and AJAX' },
        { label: 'Mobile application', technologies: 'React, Vite, and Capacitor for Android and iOS' },
        { label: 'Data and documents', technologies: 'MySQL and PDF.js' },
        { label: 'Accounts and alerts', technologies: 'Local accounts, Google Sign-In, and Capacitor Push Notifications' },
        { label: 'Integrations', technologies: 'Copyleaks API and CodeIgniter REST API connecting the web and mobile applications' },
      ],
    },
    {
      title: 'TAG',
      subtitle: '3D Parkour & AI Chase Game',
      category: 'Game Development Project',
      role: 'Game Developer',
      description: 'A fast-paced 3D game built in Unity where the player sprints across an obstacle course using parkour mechanics while being hunted by an AI opponent—getting caught means instant elimination.',
      technologies: ['Unity', 'C#'],
      highlights: [
        'Developed responsive player movement and parkour mechanics for navigating obstacles smoothly.',
        'Built and arranged the 3D obstacle course layout to create an engaging, challenging flow.',
        'Worked on the AI chaser logic so the enemy actively pursues the player through the course and triggers elimination on contact.',
      ],
    },
  ] satisfies ProjectItem[],
}



















