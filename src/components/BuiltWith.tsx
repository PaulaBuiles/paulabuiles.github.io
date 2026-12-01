import { Code2, Component, LayoutDashboard, MonitorSmartphone } from 'lucide-react';

const credentials = [
  { label: 'React', icon: Component },
  { label: 'TypeScript', icon: Code2 },
  { label: 'Modern CSS', icon: LayoutDashboard },
  { label: 'Responsive design', icon: MonitorSmartphone },
];

export function BuiltWith() {
  return (
    <section className="section built-section" aria-label="Portfolio technology">
      <div className="built-card">
        <div>
          <span className="eyebrow">Built with</span>
          <h2>A component-based portfolio</h2>
        </div>
        <div className="credential-grid">
          {credentials.map((credential) => {
            const Icon = credential.icon;
            return (
              <span className="credential" key={credential.label}>
                <Icon size={18} />
                {credential.label}
              </span>
            );
          })}
          <span className="credential wide">Reusable components</span>
        </div>
      </div>
    </section>
  );
}
