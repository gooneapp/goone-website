import {
  Code2, Smartphone, Layers, Bot, MessageSquare, Plug, Database, PenTool, LifeBuoy, GraduationCap,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  slug: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  points: string[];
}

export const SERVICES: Service[] = [
  { slug: 'custom-software', title: 'Custom Software Development', icon: Code2,
    summary: 'Business software built around how your team actually works, not a generic template.',
    points: ['Requirement workshops', 'Internal tools and back-office systems', 'Long-term maintainable codebases'] },
  { slug: 'web-applications', title: 'Web Application Development', icon: Layers,
    summary: 'Fast, secure, responsive web apps for customers, staff and partners.',
    points: ['React and TypeScript front ends', 'Role-based dashboards', 'Accessible on every screen size'] },
  { slug: 'mobile-applications', title: 'Mobile Application Development', icon: Smartphone,
    summary: 'Android and cross-platform apps that work well on everyday phones and slow networks.',
    points: ['Light, fast builds', 'Tamil and English interfaces', 'Offline-friendly data handling'] },
  { slug: 'saas-products', title: 'SaaS Product Development', icon: Layers,
    summary: 'From idea to a subscription product: multi-tenant architecture, billing and onboarding.',
    points: ['Multi-tenant architecture', 'Subscription and plan management', 'Admin and analytics consoles'] },
  { slug: 'school-erp', title: 'School ERP & Management Systems', icon: GraduationCap,
    summary: 'Admissions, attendance, exams, fees and parent communication in one platform.',
    points: ['Attendance and academic records', 'Fees, notices and reports', 'Parent and teacher apps'] },
  { slug: 'ai-automation', title: 'AI-Powered Business Automation', icon: Bot,
    summary: 'Automate repetitive work with AI that fits into the tools your team already uses.',
    points: ['Document and data extraction', 'Workflow automation', 'AI assistants grounded in your data'] },
  { slug: 'whatsapp-voice', title: 'WhatsApp & Voice Call Automation', icon: MessageSquare,
    summary: 'Official WhatsApp Business messages and automated voice calls with keypad responses.',
    points: ['Template-based WhatsApp broadcasts', 'IVR calls in Tamil and English', 'Delivery and response tracking'] },
  { slug: 'apis-integrations', title: 'API Development & Integrations', icon: Plug,
    summary: 'Connect your software with payment gateways, SMS, ERP tools and partner systems.',
    points: ['REST and webhook APIs', 'Third-party integrations', 'Secure authentication'] },
  { slug: 'database-cloud', title: 'Database & Cloud Solutions', icon: Database,
    summary: 'Reliable data models, backups and cloud hosting sized for your growth.',
    points: ['Schema design and migrations', 'Backups and monitoring', 'Cloud deployment and scaling'] },
  { slug: 'ui-ux', title: 'UI/UX Design & Product Design', icon: PenTool,
    summary: 'Research-led interface design, prototypes and design systems for web and mobile.',
    points: ['User research and flows', 'Interactive prototypes', 'Reusable design systems'] },
  { slug: 'support', title: 'Maintenance & Technical Support', icon: LifeBuoy,
    summary: 'Ongoing care after launch: updates, security fixes, performance and new features.',
    points: ['Monthly maintenance plans', 'Priority bug fixes', 'Hosting and uptime checks'] },
];

export const PROCESS_STEPS = [
  { title: 'Discovery', desc: 'We learn your goals, users, constraints and budget, then agree on scope in writing.' },
  { title: 'Design', desc: 'Wireframes and clickable prototypes so you see and approve the product before we build it.' },
  { title: 'Development', desc: 'Short build cycles with a working demo at the end of each sprint.' },
  { title: 'Testing', desc: 'Automated and manual testing, security checks and real-device checks on low-end phones.' },
  { title: 'Deployment', desc: 'Safe release to production with backups, monitoring and a handover session.' },
  { title: 'Support', desc: 'Ongoing maintenance, improvements and a clear plan for what comes next.' },
];

export const TECH_GROUPS: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'] },
  { group: 'Mobile', items: ['React Native', 'Android (Kotlin)', 'Progressive Web Apps'] },
  { group: 'Backend & APIs', items: ['Node.js', 'REST & webhooks', 'Authentication & roles', 'Payment and messaging APIs'] },
  { group: 'Data & Cloud', items: ['PostgreSQL', 'MySQL', 'Cloud hosting', 'Backups and monitoring'] },
  { group: 'Automation & AI', items: ['WhatsApp Business API', 'Voice call / IVR platforms', 'LLM-based document and workflow automation'] },
  { group: 'Quality', items: ['Type-safe code', 'Automated tests', 'SEO and accessibility', 'Secure enquiry forms'] },
];

export interface Project {
  slug: string;
  title: string;
  category: string;
  status: 'Design concept' | 'Prototype' | 'Delivered';
  summary: string;
  problem: string;
  solution: string[];
  modules: string[];
  stack: string[];
  /** Path of a self-contained HTML file to showcase in the case study. */
  demoUrl?: string;
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'school-erp',
    title: 'School ERP & Parent Communication Platform',
    category: 'School ERP · Mobile apps · Automation',
    status: 'Design concept',
    summary:
      'A school operating platform concept: an admin office console, a teacher app and a parent app, with automated voice calls, IVR responses and WhatsApp messages.',
    problem:
      'Schools spend hours each day on attendance, fee reminders, exam notices and urgent messages, and many parents still miss important information.',
    solution: [
      'One admin console for students, classes, attendance, exams, fees, homework and notices.',
      'Teachers mark attendance in one tap, and absent-student alerts send automatically.',
      'Parents get app alerts, WhatsApp messages and voice calls in Tamil or English, with keypad responses.',
      'Reports and analytics show attendance, performance, fee collection and reach by channel.',
    ],
    modules: [
      'Admin dashboard', 'Student management', 'Attendance & academic records', 'Exams & results',
      'Fees', 'Homework & materials', 'Notices & calendar', 'Automated voice calls & IVR',
      'WhatsApp communication', 'Reports & analytics', 'Teacher mobile app', 'Parent mobile app',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'WhatsApp Business API', 'Voice / IVR platform'],
    demoUrl: '/showcase/school-erp-concept.html',
    highlights: [
      'Role-based access: Super Admin, Office Admin, Class Teacher, Subject Teacher, Accountant',
      'Principal approval for mass calls above a set limit',
      'Quiet hours, retries and escalation rules for calls and messages',
      'Light, low-data screens designed for older Android phones',
    ],
  },
];

export const getProject = (slug?: string) => PROJECTS.find((p) => p.slug === slug);
