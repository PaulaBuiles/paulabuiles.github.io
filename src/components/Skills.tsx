import { technologyGroups } from '../data/technologies';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeader } from './SectionHeader';

export function Skills() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();

  return (
    <section className="section" id="tecnologias" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader
          eyebrow="Skills"
          title="Technical skills"
        />
        <div className="skills-grid">
          {technologyGroups.map((group) => (
            <article className="skill-card" key={group.category}>
              <h3>{group.category}</h3>
              <p>{group.description}</p>
              <div className="tech-list">
                {group.technologies.map((technology) => {
                  const Icon = technology.icon;
                  return (
                    <span className={technology.featured ? 'tech featured' : 'tech'} key={technology.name}>
                      <Icon aria-hidden="true" />
                      {technology.name}
                    </span>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
