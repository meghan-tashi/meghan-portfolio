export const sections = ['about', 'experience', 'projects', 'skills', 'education', 'contact'] as const;
export type SectionId = (typeof sections)[number];

export const email = 'meghantashi.h4cks@gmail.com';

export const about = {
  role: 'Security Researcher',
  intro: 'I focus on web security, API security, Android security, and offensive testing.',
  profile:
    'Cyber Security Analyst with hands-on experience in vulnerability assessment, penetration testing, and security research across web applications, APIs, Android applications, and network environments. I focus on recon, enumeration, exploitation, and technical reporting while collaborating with development teams to drive effective remediation and secure product outcomes.',
  location: 'Mumbai, Maharashtra',
  languages: ['English (fluent)', 'Hindi (native)', 'Marathi (native)'],
  interests: [
    'Web application pentesting',
    'Network pentesting and reconnaissance',
    'API security and Android security',
    'Vulnerability assessment and exploitation',
    'Privilege escalation and security research',
    'Security tooling, automation, and reporting',
  ],
};

export const experience = [
  {
    position: 'Junior Cyber Security Analyst',
    company: 'ShieldByte Infosec Pvt. Ltd.',
    location: 'Mumbai, India',
    period: 'Dec 2025 to present',
    current: true,
    responsibilities: [
      'Conducted end-to-end Vulnerability Assessment and Penetration Testing (VAPT) across web applications, APIs, Android applications, and network infrastructure for multiple clients.',
      'Exploited vulnerabilities to develop proof-of-concept (PoC) demonstrations showcasing real-world business impact and risk exposure.',
      'Directly engaged with clients throughout engagements — scoping assessments, clarifying requirements, and presenting findings and remediation guidance.',
      'Authored detailed technical reports covering reproduction steps, payloads, impact analysis, and mitigation recommendations for each engagement.',
      'Performed re-testing and validation to confirm effective remediation and secure closure of identified vulnerabilities.',
    ],
  },
  {
    position: 'Security Researcher (Intern)',
    company: 'VRSECLabs',
    location: 'Remote',
    period: 'Oct 2025 to Dec 2025 (3 months)',
    current: false,
    responsibilities: [
      'Conducting comprehensive web application penetration tests on VRSECLabs’ private targets to identify vulnerabilities and assess exploitability.',
      'Designing and executing custom recon, enumeration, and exploitation workflows using advanced tools and scripting to enhance coverage.',
      'Documenting findings with clear technical reports and collaborating with the development team to support vulnerability triage and secure coding initiatives.',
    ],
  },
];

export const paper = {
  title: 'An Exploitable App',
  journal: 'International Research Journal of Modernization in Engineering, Technology and Science (IRJMETS)',
  details: 'Vol. 5, Issue 2, Feb 2023. Peer-reviewed, open access, fully refereed. Impact factor 7.868, ISSN 2582-5208.',
  summary:
    'The paper presents an intentionally vulnerable full-stack web application demonstrating common flaws such as CSRF, open redirects, sensitive data exposure, and missing access control, along with exploitation and mitigation analysis.',
};

interface Project {
  title: string;
  href?: string;
  description: string;
  listLabel: string;
  list: string[];
  technologies: string[];
}

export const projects: Project[] = [
  {
    title: 'An Exploitable App',
    description:
      'Developed an intentionally vulnerable full-stack web application to demonstrate and test common web security flaws. It was used for manual and tool-based assessment validation.',
    listLabel: 'Vulnerabilities built in',
    list: ['Cross-Site Request Forgery', 'Open redirects', 'Sensitive data exposure', 'Missing access control'],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Web Security'],
  },
  {
    title: 'offsec-vault',
    href: 'https://0x3xp10i73r.github.io/offsec-vault/',
    description:
      'Built and maintain a public offensive security knowledge base: testing notes, lab writeups, and checklists, written to be reused during a lab, a review, or an authorized assessment.',
    listLabel: 'What’s inside',
    list: [
      '25 machine writeups from Hack The Box, TryHackMe, and Proving Grounds',
      'Web pentesting notes by bug class, with PortSwigger labs',
      'Android testing, from first APK to Frida',
      'Recon, privilege escalation, and bug bounty notes',
      'Interactive checklists that remember your progress',
      'Commands that fill in your target’s details',
    ],
    technologies: ['MkDocs Material', 'Python', 'JavaScript', 'GitHub Actions'],
  },
];

export const certification = {
  name: 'Certified Penetration Testing Professional (C|PENT)',
  issuer: 'EC-Council',
};

export const skills = [
  {
    title: 'Cybersecurity',
    items: ['Web App Pentesting', 'Network Pentesting', 'API Security', 'Android Security', 'Vulnerability Assessment', 'OWASP Top 10', 'Reconnaissance', 'Enumeration', 'Exploitation', 'Privilege Escalation'],
  },
  {
    title: 'Systems & tools',
    items: ['Linux (Kali, Ubuntu)', 'macOS', 'Bash Scripting', 'VirtualBox', 'VMware', 'Nessus', 'MobSF', 'Frida', 'Objection', 'ADB', 'Apktool', 'Burp Suite', 'Caido', 'Nmap', 'SQLMap', 'ffuf', 'Nuclei'],
  },
  {
    title: 'Workflow',
    items: ['Postman', 'Visual Studio Code', 'Notion', 'Git', 'Bash', 'Security Documentation'],
  },
  {
    title: 'Soft skills',
    items: ['Problem Solving', 'Initiative', 'Time Management', 'Communication', 'Teamwork'],
  },
];

export const education = [
  { degree: 'Bachelor of Engineering, Computer Engineering', school: 'VPPCOE', period: '2023 to 2026', gpa: 7.5 },
  { degree: 'Diploma, Computer Engineering', school: 'AISSMS Polytechnic, Pune', period: '2020 to 2023', gpa: 8.7 },
];

export const contacts = [
  { label: 'Email', value: email, href: `mailto:${email}` },
  { label: 'LinkedIn', value: 'linkedin.com/in/meghan-tashi', href: 'https://www.linkedin.com/in/meghan-tashi' },
  { label: 'GitHub', value: 'github.com/meghan-tashi', href: 'https://github.com/meghan-tashi' },
  { label: 'HackTheBox', value: 'meghan-tashi', href: 'https://www.hackthebox.com/' },
  { label: 'TryHackMe', value: 'meghan-tashi', href: 'https://tryhackme.com/' },
];

/** Every section as plain lines, for the shell's `cat` and `grep`. */
export const files: Record<SectionId, string[]> = {
  about: [about.profile, `Location: ${about.location}`, `Languages: ${about.languages.join(', ')}`, ...about.interests],
  experience: [
    ...experience.flatMap((job) => [`${job.position}, ${job.company} (${job.period})`, ...job.responsibilities]),
    `Paper: ${paper.title}. ${paper.summary}`,
  ],
  projects: [
    ...projects.flatMap((project) => [
      `${project.title}: ${project.description}`,
      `${project.listLabel}: ${project.list.join(', ')}`,
      `Built with: ${project.technologies.join(', ')}`,
    ]),
    `Certification: ${certification.name}, ${certification.issuer}`,
  ],
  skills: skills.map((group) => `${group.title}: ${group.items.join(', ')}`),
  education: education.map((item) => `${item.degree}, ${item.school}, ${item.period}, GPA ${item.gpa}/10`),
  contact: contacts.map((item) => `${item.label}: ${item.value}`),
};
