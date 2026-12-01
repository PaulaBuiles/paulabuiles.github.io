import type { IconType } from 'react-icons';

export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: IconType;
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type Technology = {
  name: string;
  icon: IconType;
  featured?: boolean;
};

export type TechnologyGroup = {
  category: string;
  description: string;
  technologies: Technology[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image?: string;
  demoUrl?: string;
  repoUrl?: string;
  technologies: string[];
  gallery: string[];
  videoUrl?: string;
  isPrivate?: boolean;
};

export type Achievement = {
  metric: string;
  title: string;
  description: string;
};
