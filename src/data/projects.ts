import type { Project } from '../types/portfolio';


export const projects: Project[] = [
  {
    id: 'api-rest-node',
    title: 'Enterprise REST API',
    description: 'A Node.js API for enterprise operations and third-party integrations.',
    longDescription:
      'At AnswerCPI, I led the design and production delivery of a Node.js REST API, including API documentation and integrations with transportation and vehicle tracking services.',
    technologies: ['Node.js', 'Express', 'MySQL', 'Swagger / OpenAPI'],
    gallery: [],
    isPrivate: true,
  },
  {
    id: 'spring-angular',
    title: 'Proyecto Nuclear Sostenible',
    description: 'Academic web application for product listings and offers.',
    longDescription:
      'An Angular frontend and Spring Boot API support searching listings, accepting or rejecting offers, and looking up transactions and reward points.',
    repoUrl: 'https://github.com/paulaBuiles/proyectoNuclearSostenible',
    technologies: ['Spring Boot', 'Angular', 'Java', 'TypeScript', 'REST API'],
    gallery: [],
  },
  {
    id: 'nest-flutter',
    title: 'Events Manager',
    description: 'Academic mobile application for campus events and enrollment.',
    longDescription:
      'A collaborative academic project. I contributed to the NestJS backend. The Flutter client includes schedules and management screens, and the API supports events, campuses, rooms, and enrollment creation and cancellation.',
    repoUrl: 'https://github.com/PaulaBuiles/events-manager',
    technologies: ['NestJS', 'Flutter', 'Dart', 'TypeScript', 'REST API'],
    gallery: [],
  },
];
