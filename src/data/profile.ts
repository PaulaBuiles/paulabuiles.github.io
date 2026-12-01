import { Github, Linkedin, Mail } from 'lucide-react';
import type { NavItem } from '../types/portfolio';

export const profile = {
  name: 'Paula Andrea Builes Loaiza',
  title: 'Full-Stack Software Engineer',
  email: 'paulaandreabuiles07.03@gmail.com',
  location: 'Colombia',
  resumeUrl: '/paula-builes-cv-en.pdf',
  githubUrl: 'https://github.com/PaulaBuiles',
  linkedinUrl: 'https://www.linkedin.com/in/paula-andrea-builes-loaiza-47959a291',
  profileImage: '/placeholders/profile-placeholder.jpeg',
  professionalCardImage: '/placeholders/tarjeta-profesional.png',
  introVideo: '',
  videoPoster: '/placeholders/project-dashboard.svg',
};

export const navItems: NavItem[] = [
  { label: 'Home', href: '#inicio' },
  { label: 'About', href: '#sobre-mi' },
  { label: 'Experience', href: '#experiencia' },
  { label: 'Projects', href: '#proyectos' },
  { label: 'Skills', href: '#tecnologias' },
  { label: 'Achievements', href: '#logros' },
  { label: 'Contact', href: '#contacto' },
];

export const socialLinks = [
  { label: 'GitHub', href: profile.githubUrl, icon: Github },
  { label: 'LinkedIn', href: profile.linkedinUrl, icon: Linkedin },
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail },
];
