import {
  FaCss3Alt,
  FaDocker,
  FaGitAlt,
  FaGithub,
  FaGitlab,
  FaHtml5,
  FaJava,
  FaJs,
  FaNodeJs,
  FaPhp,
  FaReact,
} from 'react-icons/fa';
import {
  SiCodeigniter,
  SiExpress,
  SiJira,
  SiMariadb,
  SiMongodb,
  SiMysql,
  SiOpenapiinitiative,
  SiPostgresql,
  SiPython,
  SiSpringboot,
  SiTypescript,
  
} from 'react-icons/si';
import { FaAws, FaChartBar } from 'react-icons/fa';
import { DiMsqlServer } from 'react-icons/di';
import { VscAzure } from 'react-icons/vsc';
import type { TechnologyGroup } from '../types/portfolio';

export const technologyGroups: TechnologyGroup[] = [
  {
    category: 'Backend',
    description: 'Professional work with Node.js and PHP. Academic work with Java and Spring Boot.',
    technologies: [
      { name: 'Node.js', icon: FaNodeJs },
      { name: 'Express', icon: SiExpress },
      { name: 'Java', icon: FaJava },
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'PHP', icon: FaPhp },
      { name: 'CodeIgniter', icon: SiCodeigniter },
    ],
  },
  {
    category: 'Databases',
    description: 'Database modeling, query optimization, and application support.',
    technologies: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'SQL Server', icon: DiMsqlServer },
      { name: 'MariaDB', icon: SiMariadb },
      { name: 'MongoDB', icon: SiMongodb },
    ],
  },
  {
    category: 'Tools and cloud',
    description: 'Professional work with Docker and AWS, including ECS Fargate and S3. Foundational knowledge of Azure.',
    technologies: [
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
      { name: 'GitLab', icon: FaGitlab },
      { name: 'Docker', icon: FaDocker },
      { name: 'Swagger / OpenAPI', icon: SiOpenapiinitiative },
      { name: 'Azure', icon: VscAzure },
      { name: 'Jira', icon: SiJira },
      { name: 'AWS', icon: FaAws },
    ],
  },
  {
    category: 'Data & Analytics',
    description: 'Professional work in document extraction and processing. Academic experience in data analysis with Python and Power BI.',
    technologies: [
      { name: 'Python', icon: SiPython },
      { name: 'Power BI', icon: FaChartBar },
    ],
  },
  {
    category: 'Frontend',
    description: 'Professional experience with JavaScript, React, and TypeScript. Continuing to deepen React and TypeScript.',
    technologies: [
      { name: 'React', icon: FaReact, featured: true },
      { name: 'TypeScript', icon: SiTypescript, featured: true },
      { name: 'JavaScript', icon: FaJs },
      { name: 'HTML', icon: FaHtml5 },
      { name: 'CSS', icon: FaCss3Alt },
    ],
  },
];
