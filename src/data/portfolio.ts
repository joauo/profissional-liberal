export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
}

export interface TechnologyItem {
  id: string;
  name: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  stackLabel: string;
  image: string;
  imageAlt: string;
  year: string;
  role: string;
  client: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  metrics: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'Building responsive, scalable, and high-performance web applications.',
    highlights: ['React & Next.js architecture', 'Accessible responsive interfaces', 'SEO-ready SSR & static builds'],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    description: 'Designing robust APIs and server-side solutions with modern technologies.',
    highlights: ['REST & GraphQL APIs', 'PostgreSQL & MongoDB schemas', 'Authentication & security'],
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    description: 'Creating clean, intuitive, and engaging user experiences that drive results.',
    highlights: ['Design systems & typography', 'Interactive prototyping', 'Conversion-focused user flows'],
  },
  {
    id: 'performance-optimization',
    title: 'Performance Optimization',
    description: 'Improving speed, scalability, and overall application performance.',
    highlights: ['Core Web Vitals tuning', 'Query & bundle optimization', 'Caching & edge delivery'],
  },
];

export const TECHNOLOGIES: TechnologyItem[] = [
  { id: 'javascript', name: 'JavaScript' },
  { id: 'typescript', name: 'TypeScript' },
  { id: 'react', name: 'React' },
  { id: 'nextjs', name: 'Next.js' },
  { id: 'nodejs', name: 'Node.js' },
  { id: 'expressjs', name: 'Express.js' },
  { id: 'mongodb', name: 'MongoDB' },
  { id: 'postgresql', name: 'PostgreSQL' },
  { id: 'tailwindcss', name: 'Tailwind CSS' },
  { id: 'github', name: 'Git & GitHub' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'analytics-dashboard',
    title: 'Analytics Dashboard',
    description:
      'Real-time analytics dashboard with interactive charts and advanced data visualization.',
    stackLabel: 'Next.js',
    image: '/assets/extracted/project-analytics.png',
    imageAlt: 'Dark-mode Analytics Dashboard showing interactive metric rings and revenue trend charts on a laptop screen',
    year: '2025',
    role: 'Lead Full-Stack Engineer',
    client: 'FinPay Systems',
    challenge:
      'Product and finance teams needed sub-second visibility across millions of daily transaction events without stalling browser rendering.',
    solution:
      'Architected a Next.js App Router dashboard backed by aggregated PostgreSQL time-series views, virtualized tables, and incremental streaming updates.',
    deliverables: ['Next.js + TypeScript frontend', 'PostgreSQL aggregation layer', 'Custom SVG telemetry charts'],
    metrics: ['64% faster report load times', '99.98% uptime across peak billing cycles'],
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'Full-stack e-commerce platform with secure payments and order management.',
    stackLabel: 'MERN Stack',
    image: '/assets/extracted/project-ecommerce.png',
    imageAlt: 'Editorial furniture E-Commerce Platform storefront with warm neutral tones and product showcase',
    year: '2024',
    role: 'Full-Stack Developer',
    client: 'Atelier Living',
    challenge:
      'A direct-to-consumer furniture brand outgrew its rigid template store and needed a tailored editorial catalog with reliable inventory locks.',
    solution:
      'Built a custom MERN application featuring optimistic cart syncing, tokenized Stripe checkout, and a role-gated warehouse fulfillment portal.',
    deliverables: ['React storefront & editorial lookbook', 'Node.js + Express order API', 'MongoDB inventory & webhook pipeline'],
    metrics: ['+38% checkout completion rate', 'Zero oversold SKUs during seasonal launch'],
  },
  {
    id: 'fintech-landing-page',
    title: 'Fintech Landing Page',
    description:
      'Modern landing page for a fintech startup focused on digital payments.',
    stackLabel: 'Tailwind CSS',
    image: '/assets/extracted/project-fintech.png',
    imageAlt: 'Modern dark Fintech Landing Page featuring desktop and mobile payment product previews',
    year: '2024',
    role: 'Frontend Architect & UI Designer',
    client: 'StartNext Pay',
    challenge:
      'Communicate enterprise payment reliability to early-stage founders while keeping initial page payload minimal on mobile networks.',
    solution:
      'Designed and engineered a crisp editorial marketing site in Tailwind CSS with interactive fee estimators, responsive device showcases, and 99 Lighthouse scores.',
    deliverables: ['Custom UI design system', 'Tailwind CSS responsive build', 'Interactive payment pricing module'],
    metrics: ['0.7s First Contentful Paint', '2.4x increase in qualified demo signups'],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'rohan-mehta',
    quote:
      'Arjun is an exceptional developer. He delivered our project on time with amazing attention to detail and code quality.',
    author: 'Rohan Mehta',
    role: 'CEO, FinPay',
  },
  {
    id: 'priya-sharma',
    quote:
      'Professional, reliable, and talented. Arjun understood our requirements perfectly and built a solution that exceeded expectations.',
    author: 'Priya Sharma',
    role: 'Product Manager, TechStart',
  },
  {
    id: 'daniel-james',
    quote:
      'Great communication and strong technical skills. I would highly recommend Arjun for any web development project.',
    author: 'Daniel James',
    role: 'Founder, StartNext',
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: '2023 — Present',
    role: 'Senior Full-Stack Developer',
    company: 'Independent Consultant · Bangalore',
    summary:
      'Partnering with fintech, SaaS, and e-commerce founders to architect production web platforms from concept to scale.',
  },
  {
    period: '2021 — 2023',
    role: 'Full-Stack Software Engineer',
    company: 'CloudScale Technologies',
    summary:
      'Led frontend architecture in React/Next.js and built high-throughput Node.js and PostgreSQL microservices.',
  },
  {
    period: '2020 — 2021',
    role: 'Frontend Developer',
    company: 'CraftStudio Digital',
    summary:
      'Delivered responsive marketing sites, design systems, and interactive data experiences for global B2B teams.',
  },
];
