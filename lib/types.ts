export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';

export interface ProjectMetric {
  value: string;
  label: { en: string; ar: string };
}

export interface Project {
  id: string;
  title: { en: string; ar: string };
  category: 'uiux' | 'graphic' | 'video' | 'web';
  categoryLabel: { en: string; ar: string };
  type: { en: string; ar: string };
  description: { en: string; ar: string };
  longDescription?: { en: string; ar: string };
  highlights?: { en: string[]; ar: string[] };
  metrics?: ProjectMetric[];
  image?: string;
  accent?: 'amber' | 'emerald' | 'sky' | 'violet' | 'rose';
  demoUrl?: string;
  behanceUrl?: string;
  youtubeUrl?: string;
  tiktokUrl?: string;
  githubUrl?: string;
  tags: string[];
  featured?: boolean;
}

export interface GithubRepo {
  id: string;
  name: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  highlights?: { en: string[]; ar: string[] };
  language: string;
  category: 'web' | 'qa' | 'mobile' | 'automation';
  url: string;
  demoUrl?: string;
  stars?: number;
  updatedAt: string;
  tags: string[];
  featured?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  group: 'web' | 'qa' | 'design' | 'media' | 'data';
  category: { en: string; ar: string };
  level: number;
  icon: string;
}

export interface ImpactMetric {
  id: string;
  value: string;
  label: { en: string; ar: string };
  sublabel: { en: string; ar: string };
  accent: 'amber' | 'emerald' | 'sky' | 'violet';
}

export interface TimelineItem {
  year: string;
  title: { en: string; ar: string };
  organization: { en: string; ar: string };
  description: { en: string; ar: string };
  badge?: { en: string; ar: string };
  tags: string[];
}

export interface Certification {
  title: { en: string; ar: string };
  issuer: { en: string; ar: string };
  date: string;
}

export interface Testimonial {
  id: string;
  name: { en: string; ar: string };
  role: { en: string; ar: string };
  company: { en: string; ar: string };
  avatar: string;
  content: { en: string; ar: string };
  rating: number;
}

export interface SocialLink {
  name: string;
  url: string;
  iconName: string;
  label: string;
}
