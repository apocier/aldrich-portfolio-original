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
    title: 'Hardware Repair',
    description: 'Hands-on repair and diagnostics for personal devices and gaming hardware.',
    skills: [
      'iPhone and Android phones',
      'Laptop and desktop PCs',
      'PS5 controllers',
      'Nintendo Switch controllers and consoles',
      'Xbox controllers',
      'Gadget diagnostics and repair',
    ],
  },
  {
    title: 'Development',
    description: 'Building functional, responsive full-stack applications and dynamic web pages.',
    logos: [
      {
        name: 'HTML5 / CSS3',
        icons: [
          { label: 'HTML5', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
          { label: 'CSS3', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
        ],
      },
      {
        name: 'JavaScript',
        icons: [{ label: 'JavaScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' }],
      },
      {
        name: 'Python',
        icons: [{ label: 'Python', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' }],
      },
      {
        name: 'MySQL Database Design',
        icons: [{ label: 'MySQL', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' }],
      },
      {
        name: 'Cloud & Linux Deployment',
        icons: [
          { label: 'Cloudflare', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cloudflare/cloudflare-original.svg' },
          { label: 'Linux', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg' },
        ],
      },
      {
        name: 'Java',
        icons: [{ label: 'Java', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' }],
      },
    ],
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
  {
    title: 'Hardware Repair & Gadget Work',
    category: 'Repairs',
    description:
      'Phone, laptop, desktop, and gaming-gadget repair work, including iPhone and Android devices, PS5 and Xbox controllers, and Nintendo Switch hardware.',
    tags: ['iPhone', 'Android', 'PC Repair', 'Console Controllers', 'Diagnostics'],
    href: 'https://www.facebook.com/profile.php?id=61586298466437',
    link: 'View Repair Work on Facebook',
  },
]

export const projectCategories = ['All', 'Web', 'WebProg', 'Systems', 'Repairs']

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
