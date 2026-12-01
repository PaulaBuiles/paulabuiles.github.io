import { BriefcaseBusiness } from 'lucide-react';
import { experiences } from '../data/experience';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();

  return (
    <section className="section muted-section" id="experiencia" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader
          eyebrow="Career"
          title="Professional experience"
        />
        <div className="timeline">
          {experiences.map((experience) => (
            <article className="experience-card" key={`${experience.company}-${experience.role}`}>
              <div className="timeline-marker">
                <BriefcaseBusiness size={20} />
              </div>
              <div>
                <span className="period">{experience.period}</span>
                <h3>{experience.role}</h3>
                <p className="company">{experience.company}</p>
                <p>{experience.summary}</p>
                <ul>
                  {experience.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                <div className="tag-row">
                  {experience.stack.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
