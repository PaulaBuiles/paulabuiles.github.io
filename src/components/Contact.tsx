import { Github, Linkedin, Mail, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { profile } from '../data/profile';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionHeader } from './SectionHeader';

type ContactForm = {
  name: string;
  email: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactForm, string>>;

const initialForm: ContactForm = {
  name: '',
  email: '',
  message: '',
};

export function Contact() {
  const { ref, revealClassName } = useScrollReveal<HTMLElement>();
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [successMessage, setSuccessMessage] = useState('');

  const validate = () => {
    const nextErrors: ContactErrors = {};
    if (form.name.trim().length < 2) nextErrors.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = 'Enter a valid email address.';
    if (form.message.trim().length < 10) nextErrors.message = 'Enter a message of at least 10 characters.';
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSuccessMessage('');
      return;
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name.trim()}`);
    const body = encodeURIComponent(`${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSuccessMessage('Send the draft from your email app.');
  };

  return (
    <section className="section" id="contacto" ref={ref}>
      <div className={revealClassName}>
        <SectionHeader
          eyebrow="Contact"
          title="Let’s work together"
          description="I welcome full-stack engineering opportunities and collaborations."
        />
        <div className="contact-grid">
          <div className="contact-panel">
            <a href={`mailto:${profile.email}`}>
              <Mail size={19} />
              {profile.email}
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
              <Linkedin size={19} />
              LinkedIn
            </a>
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              <Github size={19} />
              GitHub
            </a>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <label>
              Name
              <input
                type="text"
                value={form.name}
                onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name ? <span className="field-error">{errors.name}</span> : null}
            </label>
            <label>
              Email
              <input
                type="email"
                value={form.email}
                onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email ? <span className="field-error">{errors.email}</span> : null}
            </label>
            <label>
              Message
              <textarea
                rows={5}
                value={form.message}
                onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message ? <span className="field-error">{errors.message}</span> : null}
            </label>
            <button className="button primary" type="submit">
              Open email draft
              <Send size={17} />
            </button>
            {successMessage ? <p className="success-message" role="status">{successMessage}</p> : null}
          </form>
        </div>
      </div>
    </section>
  );
}
