export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export type SkillCategory = 'all' | 'security-code' | 'tools-soft';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  focusAreas: string[];
  iconKey:
    | 'shield'
    | 'terminal'
    | 'code'
    | 'palette'
    | 'cpu'
    | 'file-spreadsheet'
    | 'message-square'
    | 'users';
}

export type ProjectCategory = 'all' | 'programming' | 'cybersecurity' | 'websites';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  summary: string;
  description: string;
  technologies: string[];
  highlights: string[];
  codePreviewTitle: string;
  codePreviewSnippet: string;
  imagePath?: string;
  schematicType?: 'scanner' | 'cipher' | 'portfolio-grid';
  featured?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_METRICS = [
  {
    value: 'B.Sc.',
    label: 'Cybersecurity Studies',
    detail: 'University of Juba',
  },
  {
    value: '08',
    label: 'Core Disciplines',
    detail: 'Security, Code & Collaboration',
  },
  {
    value: '06',
    label: 'Featured Builds',
    detail: 'Python, Labs & Web Systems',
  },
  {
    value: '100%',
    label: 'Responsive Craft',
    detail: 'Accessible Semantic Markup',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'cybersecurity',
    name: 'Cybersecurity',
    category: 'security-code',
    categoryLabel: 'Digital Defense',
    summary:
      'Foundational network defense, threat modeling, password hygiene, and vulnerability assessment practices learned through academic labs and hands-on tooling.',
    focusAreas: ['Network Reconnaissance', 'Threat Analysis', 'Access Control'],
    iconKey: 'shield',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'security-code',
    categoryLabel: 'Programming',
    summary:
      'Writing clean automation scripts, CLI utilities, log parsers, and security learning tools using standard libraries and modular structure.',
    focusAreas: ['Security Automation', 'Log Parsing', 'CLI Utilities'],
    iconKey: 'terminal',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'security-code',
    categoryLabel: 'Web Architecture',
    summary:
      'Crafting semantic, SEO-friendly HTML5 document structures with accessible landmarks, clean heading hierarchies, and metadata optimization.',
    focusAreas: ['Semantic Landmarks', 'SEO Metadata', 'Accessibility'],
    iconKey: 'code',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'security-code',
    categoryLabel: 'Interface Design',
    summary:
      'Building responsive layouts with Flexbox, CSS Grid, fluid typography, smooth GPU-composited transitions, and modern dark-theme contrast systems.',
    focusAreas: ['Responsive Grids', 'Fluid Typography', 'Motion Polish'],
    iconKey: 'palette',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'security-code',
    categoryLabel: 'Frontend Logic',
    summary:
      'Implementing interactive DOM behaviors, accessible keyboard navigation, form validation, state management, and smooth client-side filtering.',
    focusAreas: ['DOM & Events', 'Accessible Menus', 'Client Validation'],
    iconKey: 'cpu',
  },
  {
    id: 'microsoft-office',
    name: 'Microsoft Office',
    category: 'tools-soft',
    categoryLabel: 'Productivity',
    summary:
      'Proficient in Word, Excel, and PowerPoint for structured security documentation, academic research reports, data tracking, and technical briefings.',
    focusAreas: ['Technical Reports', 'Spreadsheet Analysis', 'Presentations'],
    iconKey: 'file-spreadsheet',
  },
  {
    id: 'communication',
    name: 'Communication',
    category: 'tools-soft',
    categoryLabel: 'Professional Practice',
    summary:
      'Translating complex technical risks and software architectures into clear, actionable language for peers, instructors, and non-technical audiences.',
    focusAreas: ['Technical Writing', 'Risk Briefings', 'Active Listening'],
    iconKey: 'message-square',
  },
  {
    id: 'teamwork',
    name: 'Teamwork',
    category: 'tools-soft',
    categoryLabel: 'Collaboration',
    summary:
      'Collaborating effectively in university study groups, code reviews, and group security exercises with shared accountability and structured workflows.',
    focusAreas: ['Peer Code Review', 'Group Labs', 'Shared Delivery'],
    iconKey: 'users',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'netwatch-scanner',
    title: 'NetWatch Local Port & Service Auditor',
    category: 'cybersecurity',
    categoryLabel: 'Cybersecurity Learning',
    year: '2026',
    featured: true,
    imagePath: '/src/assets/images/project_security_lab_1797115312743.jpg',
    summary:
      'A Python-based educational socket scanner built to map open TCP ports on local lab hosts and flag common insecure service banners.',
    description:
      'Developed as a controlled cybersecurity lab study at the University of Juba to understand TCP handshakes, socket timeouts, and service banner fingerprinting. Generates structured audit summaries for authorized local testing.',
    technologies: ['Python 3', 'Socket API', 'Cybersecurity', 'JSON Reporting'],
    highlights: [
      'Scans configurable port ranges with bounded concurrent threads for responsive execution.',
      'Identifies common plaintext protocols and maps ports to standard IANA service names.',
      'Exports clean timestamped audit reports designed for defensive hardening checklists.',
    ],
    codePreviewTitle: 'port_probe.py',
    codePreviewSnippet: `def inspect_port(host: str, port: int, timeout: float = 0.6) -> dict:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.settimeout(timeout)
        status = sock.connect_ex((host, port))
        return {
            "port": port,
            "state": "open" if status == 0 else "closed",
            "service": COMMON_PORTS.get(port, "unknown"),
        }`,
  },
  {
    id: 'pyvault-pass-analyzer',
    title: 'PyShield Password Entropy & Policy Evaluator',
    category: 'programming',
    categoryLabel: 'Programming Project',
    year: '2026',
    featured: true,
    imagePath: '/src/assets/images/project_python_engine_1797115310058.jpg',
    summary:
      'An interactive Python utility that calculates Shannon entropy, checks common dictionary patterns, and recommends hardened passphrases.',
    description:
      'Built to bridge Python programming fundamentals with authentication security principles. Evaluates credential resilience without storing sensitive input, teaching users why length and unpredictability outperform simple substitutions.',
    technologies: ['Python', 'Math / Entropy', 'Hashlib', 'CLI Design'],
    highlights: [
      'Computes character-set pool size and estimated entropy bits in real time.',
      'Detects predictable keyboard sequences and repeated character patterns.',
      'Includes an optional cryptographic passphrase generator using Python secrets.',
    ],
    codePreviewTitle: 'entropy_audit.py',
    codePreviewSnippet: `import math, secrets, string

def calculate_entropy(candidate: str) -> float:
    charset = sum([
        26 if any(c.islower() for c in candidate) else 0,
        26 if any(c.isupper() for c in candidate) else 0,
        10 if any(c.isdigit() for c in candidate) else 0,
        32 if any(not c.isalnum() for c in candidate) else 0,
    ])
    return round(len(candidate) * math.log2(max(charset, 1)), 2)`,
  },
  {
    id: 'akok-futuristic-portfolio',
    title: 'Personal Developer & Security Portfolio',
    category: 'websites',
    categoryLabel: 'Personal Website',
    year: '2026',
    featured: true,
    imagePath: '/src/assets/images/project_web_showcase_1797115311220.jpg',
    summary:
      'A responsive, dark-navy and electric-blue personal website engineered with semantic HTML5, modern CSS layout systems, and accessible JavaScript.',
    description:
      'Designed from the ground up to showcase academic progress, technical capabilities, and contact pathways with WCAG AA legibility, keyboard-accessible mobile drawer mechanics, and structured Schema.org SEO metadata.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'SEO & Accessibility'],
    highlights: [
      'Accessible hamburger navigation supporting outside-click, link-click, and Escape dismissal.',
      'Animated network canvas backdrop honoring prefers-reduced-motion user settings.',
      'Zero-pill editorial typography paired with high-contrast electric blue interaction states.',
    ],
    codePreviewTitle: 'seo-schema.json',
    codePreviewSnippet: `{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Akok Mayol",
  "jobTitle": "Cybersecurity Student & Web Developer",
  "affiliation": "University of Juba"
}`,
  },
  {
    id: 'log-sentinel-parser',
    title: 'AuthLog Anomaly & Brute-Force Summarizer',
    category: 'cybersecurity',
    categoryLabel: 'Cybersecurity Learning',
    year: '2025',
    schematicType: 'scanner',
    summary:
      'A Python log-analysis script that parses simulated SSH authentication logs to surface repeated failed login bursts by source IP.',
    description:
      'Created during self-directed incident response practice to study how defenders spot credential stuffing and brute-force patterns inside noisy authentication records.',
    technologies: ['Python', 'Regex', 'Log Analysis', 'CSV Export'],
    highlights: [
      'Aggregates failed authentication timestamps into 5-minute sliding windows.',
      'Flags high-frequency source addresses and exports summary tables for Excel review.',
      'Reinforces defensive monitoring fundamentals and clean regex pattern matching.',
    ],
    codePreviewTitle: 'log_parser.py',
    codePreviewSnippet: `FAILED_PATTERN = re.compile(r"Failed password for .* from (\\d+\\.\\d+\\.\\d+\\.\\d+)")

def summarize_attempts(lines: list[str]) -> dict[str, int]:
    counts: dict[str, int] = {}
    for line in lines:
        if match := FAILED_PATTERN.search(line):
            ip = match.group(1)
            counts[ip] = counts.get(ip, 0) + 1
    return dict(sorted(counts.items(), key=lambda item: item[1], reverse=True))`,
  },
  {
    id: 'student-study-planner',
    title: 'Campus Coursework & Lab Tracker CLI',
    category: 'programming',
    categoryLabel: 'Programming Project',
    year: '2025',
    schematicType: 'cipher',
    summary:
      'A lightweight Python command-line task manager designed for tracking university cybersecurity labs, coding assignments, and deadlines.',
    description:
      'Built to apply clean data persistence, input validation, and structured reporting in Python while organizing weekly coursework across programming and digital security modules.',
    technologies: ['Python', 'JSON Storage', 'CLI', 'Input Validation'],
    highlights: [
      'Supports adding, filtering, completing, and exporting tasks to spreadsheet-ready CSV.',
      'Enforces defensive input sanitization and safe file handling.',
      'Clean terminal formatting with zero external runtime dependencies.',
    ],
    codePreviewTitle: 'tracker.py',
    codePreviewSnippet: `def add_assignment(tasks: list[dict], title: str, module: str, due: str) -> list[dict]:
    clean_title = title.strip()
    if not clean_title:
        raise ValueError("Assignment title cannot be empty.")
    return [*tasks, {"title": clean_title, "module": module, "due": due, "done": False}]`,
  },
  {
    id: 'cyber-awareness-microsite',
    title: 'Campus Digital Hygiene Guide Website',
    category: 'websites',
    categoryLabel: 'Personal Website',
    year: '2025',
    schematicType: 'portfolio-grid',
    summary:
      'A fast, mobile-first informational web project explaining phishing detection, two-factor authentication, and safe browsing for university students.',
    description:
      'Combines clear technical communication with clean HTML5/CSS3/JavaScript design to make everyday digital security practices approachable on both desktop and low-bandwidth mobile screens.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    highlights: [
      'Interactive phishing-URL inspection checklist built with vanilla JavaScript.',
      'Lightweight single-page layout optimized for rapid mobile loading.',
      'Clear visual hierarchy designed for student peer workshops and group presentations.',
    ],
    codePreviewTitle: 'url-check.js',
    codePreviewSnippet: `export function checkSuspiciousUrl(rawUrl) {
  const parsed = new URL(rawUrl.trim());
  const usesHttps = parsed.protocol === 'https:';
  const hasAtSymbol = rawUrl.includes('@');
  return { usesHttps, hasAtSymbol, host: parsed.hostname };
}`,
  },
];

export const CONTACT_DETAILS = {
  email: 'cosmiqakok@gmail.com',
  location: 'Juba, South Sudan',
  university: 'University of Juba',
  availability: 'Open to internships, collaborative coding, and cybersecurity learning projects',
  socials: [
    {
      name: 'GitHub',
      handle: '@akokmayol',
      url: 'https://github.com/',
      description: 'Code repositories, Python security scripts, and web builds.',
    },
    {
      name: 'LinkedIn',
      handle: 'Akok Mayol',
      url: 'https://www.linkedin.com/',
      description: 'Academic milestones, technical profile, and professional network.',
    },
    {
      name: 'X (Twitter)',
      handle: '@akokmayol',
      url: 'https://x.com/',
      description: 'Cybersecurity notes, web design insights, and tech community.',
    },
  ],
};
