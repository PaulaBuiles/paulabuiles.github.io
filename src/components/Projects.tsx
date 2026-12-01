import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { projects } from '../data/projects';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { Project } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { SectionHeader } from './SectionHeader';

export function Projects() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);

  return (
    <section className="section" id="proyectos" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader eyebrow="Portfolio" title="Featured projects" />
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.id}>
              {project.image && <img src={project.image} alt="" loading="lazy" />}
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-row">
                  {project.technologies.map((technology) => (
                    <span className="tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  <button className="button secondary" type="button" onClick={() => setSelectedProject(project)}>
                    {project.isPrivate ? 'Read case study' : 'View project'}
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
