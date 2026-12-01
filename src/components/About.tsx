import { CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeader } from './SectionHeader';

const strengths = [
  'Problem solving',
  'Continuous learning',
  'Team collaboration',
  'Technical communication',
  'Maintainable software',
];

export function About() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();

  return (
    <section className="section" id="sobre-mi" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader
          eyebrow="About"
          title="Full-stack engineering for enterprise systems"
        />
        <div className="about-grid">
          <div className="text-panel">
            <p>
              I build and maintain enterprise applications across REST APIs, web interfaces, databases, and third-party integrations.
            </p>
            <p>
              My work includes technical leadership, system migrations, and workflow automation. I am interested in architecture that keeps growing applications maintainable.
            </p>
            <h3>Education</h3>
            <p>Software Engineering, Corporación Universitaria Empresarial Alexander von Humboldt</p>
          </div>
          <div className="strengths">
            {strengths.map((strength) => (
              <div className="strength-item" key={strength}>
                <CheckCircle2 size={18} />
                <span>{strength}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
