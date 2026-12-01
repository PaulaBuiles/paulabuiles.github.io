import type { ExperienceItem } from '../types/portfolio';

export const experiences: ExperienceItem[] = [
  {
    role: 'Software Engineer (Contract)',
    company: 'Magnar',
    period: 'September 2026 – November 2026',
    summary:
      'Developed web scrapers with TypeScript and Node.js to collect legal regulations and documents from government portals across Latin America.',
    highlights: [
      'Implemented document identification, deduplication, and PDF processing.',
      'Ran and optimized extraction workflows on AWS.',
    ],
    stack: ['TypeScript', 'Node.js', 'AWS'],
  },
  {
    role: 'Software Engineer / Technical Lead',
    company: 'AnswerCPI S.A.S.',
    period: 'June 2023 – June 2026',
    summary:
      'Led the design, development, and production delivery of a Node.js REST API for enterprise operations.',
    highlights: [
      'Coordinated and mentored up to three engineers on architecture, business logic, and implementation.',
      'Integrated RNDC, SuperTransporte, and GPS services to automate transport workflows and support vehicle monitoring.',
      'Documented REST APIs with Swagger and OpenAPI and maintained enterprise features across PHP, JavaScript, React, and TypeScript.',
      'Optimized database queries and contributed to integration testing, Docker environments, and CI/CD.',
    ],
    stack: ['Node.js', 'Express', 'PHP', 'CodeIgniter', 'MySQL', 'PostgreSQL', 'MongoDB', 'Docker', 'React', 'TypeScript'],
  },
];
