import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { profile } from '../../data/profile';
import { getSocialById } from '../../data/socials';
import { SocialBrandIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Contact.css';

interface ContactProps {
  onNotify: (message: string) => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact({ onNotify }: ContactProps) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedMailto, setSubmittedMailto] = useState(false);
  const [copied, setCopied] = useState(false);

  const linkedin = getSocialById('linkedin');
  const youtube = getSocialById('youtube');
  const featuredSocial = linkedin || youtube;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify('Email address copied to clipboard');
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      onNotify(`Copy manually: ${profile.email}`);
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const mailSubject = encodeURIComponent(form.subject.trim());
    const mailBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`;

    setSubmittedMailto(true);
    onNotify('Opening your email client with the message ready to send');
    window.location.href = mailtoUrl;
  };

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submittedMailto) setSubmittedMailto(false);
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">08 / Contact</span>
            <h2 id="contact-heading" className="section-title">
              Let&apos;s start <em className="serif-accent">a conversation.</em>
            </h2>
            <p className="section-subtitle">
              Whether it&apos;s engineering, creative collaboration, emerging technology, or
              an interesting idea—feel free to reach out directly.
            </p>
          </div>
        </Reveal>

        <div className="contact-layout">
          <div className="contact-info">
            <Reveal delayMs={50}>
              <div className="glass-surface glass-interactive tint-mint contact-card">
                <div className="contact-card-head">
                  <div className="contact-icon icon-chip--mint">
                    <Mail size={19} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="contact-card-label">Email</p>
                    <a
                      id="contact-email-link"
                      href={`mailto:${profile.email}`}
                      className="contact-card-value"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>
                <div className="contact-card-actions">
                  <button
                    id="copy-email-button"
                    type="button"
                    className="btn btn-glass"
                    onClick={handleCopyEmail}
                  >
                    {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                    <span>{copied ? 'Copied' : 'Copy Email'}</span>
                  </button>
                  <a href={`mailto:${profile.email}`} className="btn btn-glass">
                    <Mail size={16} aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>
                </div>
              </div>
            </Reveal>

            {featuredSocial && (
              <Reveal delayMs={110}>
                <div className="glass-surface glass-interactive tint-peach contact-card">
                  <div className="contact-card-head">
                    <div className="contact-icon icon-chip--peach">
                      <SocialBrandIcon platform={featuredSocial.platform} size={19} />
                    </div>
                    <div>
                      <p className="contact-card-label">{featuredSocial.label}</p>
                      <a
                        id={`contact-${featuredSocial.id}-link`}
                        href={featuredSocial.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card-value"
                      >
                        {featuredSocial.handle}
                      </a>
                    </div>
                  </div>
                  <div className="contact-card-actions">
                    <a
                      href={featuredSocial.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-glass"
                    >
                      <span>
                        {featuredSocial.platform === 'LinkedIn'
                          ? 'View LinkedIn Profile'
                          : 'Visit YouTube Channel'}
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          <Reveal delayMs={90}>
            <div className="glass-surface tint-neutral contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="contact-name" className="form-label">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      className="form-input"
                      placeholder="Your full name"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      aria-invalid={Boolean(errors.name)}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>

                  <div className="form-field">
                    <label htmlFor="contact-email" className="form-label">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      className="form-input"
                      placeholder="you@example.com"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-subject" className="form-label">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="What would you like to talk about?"
                    value={form.subject}
                    onChange={(e) => updateField('subject', e.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                  />
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    className="form-textarea"
                    placeholder="Share a brief note about your project, idea, or question..."
                    value={form.message}
                    onChange={(e) => updateField('message', e.target.value)}
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>

                {submittedMailto && (
                  <div className="form-feedback" role="status">
                    <Check size={17} aria-hidden="true" />
                    <span>
                      Your email draft is ready via your default mail app. You can also
                      email <strong>{profile.email}</strong> directly.
                    </span>
                  </div>
                )}

                <div className="form-submit-row">
                  <button id="contact-submit-button" type="submit" className="btn btn-primary">
                    <Send size={16} strokeWidth={1.9} aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                  <span className="form-note">
                    Opens your email app with your message ready to send.
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
