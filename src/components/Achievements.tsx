import { achievements } from '../data/achievements';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeader } from './SectionHeader';

export function Achievements() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();

  return (
    <section className="section muted-section" id="logros" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader
          eyebrow="Highlights"
          title="Selected contributions"
        />
        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article className="achievement-card" key={achievement.title}>
              <strong>{achievement.metric}</strong>
              <h3>{achievement.title}</h3>
              <p>{achievement.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
