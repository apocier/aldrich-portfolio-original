export const navigationLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Profile', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const homeCards = [
  {
    title: 'Profile',
    description:
      'BSIT student at Asia Pacific College focusing on systems administration, home lab configurations, and custom web applications.',
    href: '#about',
    link: 'Read Full Profile',
  },
  {
    title: 'Skills',
    description:
      'Hardware diagnostics, Linux server orchestration, full-stack Python development, and practical tech troubleshooting.',
    href: '#skills',
    link: 'View All Skills',
  },
  {
    title: 'Projects',
    description: 'Explore a full-stack equipment reservation system, home lab projects, and this WebProg portfolio.',
    href: '#projects',
    link: 'View My Work',
  },
]

export const skillGroups = [
  {
    title: 'Troubleshooting',
    description: 'Diagnosing and fixing issues across systems, devices, and network infrastructure.',
    skills: [
      'Software Troubleshooting',
      'Hardware Diagnostics',
      'System Repair',
      'Performance Tuning',
      'Device Configuration',
      'Mobile Device Repair',
      'iOS, Switch, and PS4 jailbreaking',
    ],
  },
  {
    title: 'Development',
    description: 'Building functional, responsive full-stack applications and dynamic web pages.',
    skills: ['HTML5 / CSS3', 'JavaScript', 'Python', 'MySQL Database Design', 'Cloud & Linux Deployment', 'Java'],
  },
  {
    title: 'Tools & Infrastructure',
    description: 'Using creative tools, developer software, and self-hosted server utilities.',
    skills: ['Docker', 'Cloudflare Tunnels', 'Git & GitHub', 'VS Code', 'Figma', 'OutSystems'],
  },
  {
    title: 'Collaboration',
    description: 'Working with teams to shape raw technical concepts into complete solutions.',
    skills: ['Technical Communication', 'Problem Solving', 'Teamwork', 'Adaptability'],
  },
]

export const projects = [
  {
    title: 'BMO Equipment Reservation System',
    category: 'Web',
    description:
      'A full-stack Python application for reserving equipment, with custom database schemas, multi-role permissions, and automated reservation workflows.',
    tags: ['Python', 'MySQL', 'Full-stack'],
    href: 'https://bmo.aldocr.space/',
    link: 'Open Live Project',
  },
  {
    title: 'Personal Portfolio',
    category: 'WebProg',
    description:
      'My original Columbina-themed WebProg portfolio, rebuilt as a responsive React single-page application.',
    tags: ['WebProg', 'React', 'Vite', 'Tailwind CSS'],
    href: 'https://github.com/apocier/aldrich-portfolio-original',
    link: 'View Repository',
  },
  {
    title: 'Home Lab',
    category: 'Systems',
    description:
      'Self-managed services including local tunnels, network-attached storage, Linux servers, and custom game servers.',
    tags: ['Linux', 'Docker', 'Networking', 'Cloudflare Tunnels', 'Self-hosted Services', 'Game Servers', 'WebDAV Storage Server', 'NAS', 'AWS Cloud'],
  },
]

export const projectCategories = ['All', 'Web', 'WebProg', 'Systems']

export const contactItems = [
  { label: 'Email', value: 'apocier@student.apc.edu.ph', href: 'mailto:apocier@student.apc.edu.ph', icon: 'mail' },
  { label: 'Email', value: 'aldrichocier@outlook.com', href: 'mailto:aldrichocier@outlook.com', icon: 'mail' },
  {
    label: 'Location',
    value: 'Quezon City, Metro Manila',
    href: 'https://maps.google.com/?q=Quezon+City+Metro+Manila',
    icon: 'location',
  },
  { label: 'Website', value: 'www.aldocr.space', href: 'https://www.aldocr.space', icon: 'website' },
  { label: 'Facebook', value: 'Aldrich Ocier', href: 'https://www.facebook.com/ald.jrl/', icon: 'facebook' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/apocier', icon: 'github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/aldrich-jarl-ocier-ab000b381/',
    icon: 'linkedin',
  },
]
