export type Language = 'en' | 'ar';
export type Theme = 'dark' | 'light';

export interface Project {
  id: string;
  title: { en: string; ar: string };
  category: 'uiux' | 'graphic' | 'video' | 'web';
  categoryLabel: { en: string; ar: string };
  type: { en: string; ar: string };
  description: { en: string; ar: string };
  longDescription?: { en: string; ar: string };
  image: string;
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
  language: string;
  url: string;
  demoUrl?: string;
  stars?: number;
  tags: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: { en: string; ar: string };
  level: number;
  icon: string;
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
