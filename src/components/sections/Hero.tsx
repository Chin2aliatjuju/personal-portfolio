import { ArrowDownRight, Download } from 'lucide-react';
import { profile } from '../../data/profile';
import { socialLinks } from '../../data/socials';
import { SocialBrandIcon } from '../icons/BrandIcons';
import './Hero.css';

export function Hero() {
  return (
    <section id="top" className="hero-section" aria-label="Introduction">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-name hero-stagger hero-stagger--1">{profile.name}</p>

            <h1 className="hero-headline hero-stagger hero-stagger--2">
              {profile.headline}
            </h1>

            <p className="hero-intro hero-stagger hero-stagger--3">
              {profile.introduction}
            </p>

            <div className="hero-actions hero-stagger hero-stagger--4">
              <a id="hero-explore-cta" href="#projects" className="btn btn-primary">
                <span>Explore My Work</span>
                <ArrowDownRight size={18} strokeWidth={1.9} aria-hidden="true" />
              </a>

              <a
                id="hero-resume-cta"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
                className="btn btn-glass"
              >
                <Download size={17} strokeWidth={1.9} aria-hidden="true" />
                <span>Download My Resume</span>
              </a>
            </div>

            <div className="hero-socials hero-stagger hero-stagger--5" aria-label="Social profiles">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  id={`hero-social-${social.id}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social-link"
                  aria-label={`${social.label} (opens in a new tab)`}
                  title={social.label}
                >
                  <SocialBrandIcon platform={social.platform} size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual hero-stagger hero-stagger--portrait">
            <div className="portrait-halo" aria-hidden="true" />
            <figure className="glass-surface portrait-card tint-neutral">
              <div className="portrait-media">
                <img
                  src={profile.photoUrl}
                  alt={profile.photoAlt}
                  width={864}
                  height={1152}
                  decoding="async"
                  fetchPriority="high"
                  className="portrait-image"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="portrait-caption-title">{profile.name}</span>
                <span className="portrait-caption-meta">
                  {profile.photoIsPlaceholder ? 'Replaceable photo' : profile.location}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
