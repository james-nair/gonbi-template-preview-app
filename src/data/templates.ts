export interface TemplateConfig {
  id: string;
  name: string;
  industry: string;
  description: string;
  palette: {
    primary: string;
    accent: string;
    background: string;
  };
  pages: { label: string; path: string }[];
  repoUrl: string;
}

export const templates: TemplateConfig[] = [
  {
    id: 'agency',
    name: 'Agency',
    industry: 'Creative & Marketing',
    description: 'Bold editorial grid with oversized type. Built for agencies that want to make an impression.',
    palette: { primary: '#1A1A1A', accent: '#FFD600', background: '#FFFFFF' },
    pages: [
      { label: 'Home',     path: '/' },
      { label: 'About',    path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Contact',  path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-agency',
  },
  {
    id: 'saas',
    name: 'SaaS',
    industry: 'Software & Tech',
    description: 'Clean, minimal layout with a functional feature grid. Ideal for software products.',
    palette: { primary: '#1565C0', accent: '#E3F2FD', background: '#FAFAFA' },
    pages: [
      { label: 'Home',     path: '/' },
      { label: 'About',    path: '/about' },
      { label: 'Features', path: '/features' },
      { label: 'Contact',  path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-saas',
  },
  {
    id: 'portfolio',
    name: 'Portfolio',
    industry: 'Freelancer & Personal Brand',
    description: 'Full-bleed images with typographic hierarchy. Built for creatives and freelancers.',
    palette: { primary: '#3E2723', accent: '#FFF8E1', background: '#FAFAF8' },
    pages: [
      { label: 'Home',    path: '/' },
      { label: 'About',   path: '/about' },
      { label: 'Work',    path: '/work' },
      { label: 'Contact', path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-portfolio',
  },
  {
    id: 'corporate',
    name: 'Corporate',
    industry: 'Professional Services & Enterprise',
    description: 'Structured columns with a trustworthy, conservative aesthetic for enterprises.',
    palette: { primary: '#0D2B5E', accent: '#CFD8DC', background: '#FFFFFF' },
    pages: [
      { label: 'Home',     path: '/' },
      { label: 'About',    path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Contact',  path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-corporate',
  },
  {
    id: 'food-beverage',
    name: 'Food & Beverage',
    industry: 'Restaurants, Cafés & Food Brands',
    description: 'Image-heavy with warm, rich tones. Designed to make food look irresistible.',
    palette: { primary: '#8B3A2A', accent: '#FFF3E0', background: '#FDF6F0' },
    pages: [
      { label: 'Home',    path: '/' },
      { label: 'About',   path: '/about' },
      { label: 'Menu',    path: '/menu' },
      { label: 'Contact', path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-food-beverage',
  },
  {
    id: 'services',
    name: 'Services',
    industry: 'Trade & Local Services',
    description: 'Approachable layout with clear CTAs and trust signals. Built for service businesses.',
    palette: { primary: '#2E5E3E', accent: '#E8F5E9', background: '#F9FAFB' },
    pages: [
      { label: 'Home',     path: '/' },
      { label: 'About',    path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Contact',  path: '/contact' },
    ],
    repoUrl: 'https://github.com/YOUR_ORG/template-services',
  },
];
