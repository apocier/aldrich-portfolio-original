export const skillGroups = [
  {
    name: 'Troubleshooting',
    description: 'Hands-on problem solving across devices, operating systems, and networks.',
    skills: ['Hardware diagnostics', 'Software troubleshooting', 'System repair', 'Performance tuning', 'Device configuration', 'Mobile repair'],
  },
  {
    name: 'Development',
    description: 'Building useful, responsive applications from interface to database.',
    skills: ['HTML5 & CSS3', 'JavaScript', 'Python', 'MySQL', 'Java', 'Responsive web apps'],
  },
  {
    name: 'Tools & infrastructure',
    description: 'Working with developer tools, Linux services, and self-hosted systems.',
    skills: ['Linux', 'Docker', 'Cloudflare Tunnels', 'Git & GitHub', 'VS Code', 'Figma', 'OutSystems'],
  },
  {
    name: 'Collaboration',
    description: 'Turning rough technical ideas into complete solutions with other people.',
    skills: ['Technical communication', 'Problem solving', 'Teamwork', 'Adaptability'],
  },
]

export const projects = [
  {
    title: 'BMO Equipment Reservation System',
    category: 'Web',
    description:
      'A full-stack Python application for reserving equipment, with custom database schemas, multi-role permissions, and automated reservation workflows.',
    tags: ['Python', 'MySQL', 'Full-stack'],
    art: 'project-art-violet',
    number: '01',
    href: 'https://bmo.aldocr.space/',
    linkLabel: 'Open live project',
  },
  {
    title: 'Developer Portfolio',
    category: 'Web',
    description:
      'My WebProg portfolio, rebuilt from a multi-page HTML, CSS, and JavaScript site into a responsive React single-page application.',
    tags: ['WebProg', 'React', 'Vite', 'Tailwind CSS'],
    art: 'project-art',
    number: '02',
    href: 'https://github.com/apocier/aldrich-portfolio',
    linkLabel: 'View GitHub repository',
  },
  {
    title: 'Home Lab & Self-hosted Services',
    category: 'Systems',
    description:
      'A hands-on home lab for experimenting with Linux servers, local VPN tunnels, network-attached storage, and custom game servers.',
    tags: ['Linux', 'Docker', 'Networking'],
    art: 'project-art-orange',
    number: '03',
    href: 'https://github.com/apocier',
    linkLabel: 'Explore my GitHub',
  },
]

export const projectCategories = ['All', 'Web', 'Systems']

export const contactLinks = [
  { label: 'GitHub', detail: 'github.com/apocier', href: 'https://github.com/apocier', icon: 'github' },
  {
    label: 'LinkedIn',
    detail: 'Aldrich Jarl Ocier',
    href: 'https://www.linkedin.com/in/aldrich-jarl-ocier-ab000b381/',
    icon: 'linkedin',
  },
  { label: 'Email', detail: 'aldrichocier@outlook.com', href: 'mailto:aldrichocier@outlook.com', icon: 'mail' },
]
