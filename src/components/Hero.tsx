import { ArrowDown, Download, ExternalLink } from 'lucide-react';
import { profile, socialLinks } from '../data/profile';
import { VideoIntro } from './VideoIntro';

export function Hero() {
  return (
    <section className="hero section" id="inicio">
      <div className="hero-content">
        <div className="hero-copy">
          <h1>{profile.name}</h1>
          <p className="hero-title">{profile.title}</p>
          <p className="hero-description">
            I’m a full-stack software engineer with <strong>3+ years of experience</strong> building enterprise applications, designing REST APIs, and integrating business systems. My core stack is Node.js, TypeScript, React, and SQL.
          </p>
          <p className="hero-description">
            My work also includes web scraping and document processing. Through university projects, I’ve developed skills in data analysis with Python and Power BI.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#proyectos">
              Explore projects
              <ArrowDown size={18} />
            </a>
            <a className="button secondary" href={profile.resumeUrl} download>
              Download CV
              <Download size={18} />
            </a>
          </div>

          <div className="social-row" aria-label="Professional profiles">
            {socialLinks.slice(0, 2).map((link) => {
              const Icon = link.icon;
              return (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" aria-label={link.label}>
                  <Icon size={20} />
                  <span>{link.label}</span>
                  <ExternalLink size={14} />
                </a>
              );
            })}
          </div>
        </div>

        <div className="hero-media">
          <div className="profile-card">
            <img src={profile.profileImage} alt="Portrait of Paula Andrea Builes Loaiza" />
            <div>
              <strong>{profile.title}</strong>
              <span>REST APIs · Integrations · Databases</span>
            </div>
          </div>
          <img
            className="professional-card-image"
            src={profile.professionalCardImage}
            alt="Professional credential for Paula Andrea Builes Loaiza"
          />
          {profile.introVideo && <VideoIntro />}
        </div>
      </div>
    </section>
  );
}
