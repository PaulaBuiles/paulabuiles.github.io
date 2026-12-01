import { profile, socialLinks } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {currentYear} {profile.name}. FullStack Developer | Software Engineer.
      </p>
      <div>
        {socialLinks.map((link) => {
          const Icon = link.icon;
          return (
            <a key={link.label} href={link.href} target={link.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" aria-label={link.label}>
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </footer>
  );
}
