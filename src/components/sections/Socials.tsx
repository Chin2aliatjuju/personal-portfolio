import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../../data/socials';
import { SocialBrandIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Socials.css';

export function Socials() {
  const isSingle = socialLinks.length === 1;
  const gridClass = isSingle
    ? 'socials-grid is-single'
    : socialLinks.length < 4
      ? 'socials-grid is-few'
      : 'socials-grid';

  return (
    <section id="social" className="section" aria-labelledby="social-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">07 / Social Media</span>
            <h2 id="social-heading" className="section-title">
              {isSingle ? (
                <>
                  Follow along <em className="serif-accent">on YouTube.</em>
                </>
              ) : (
                <>
                  Connect across <em className="serif-accent">platforms.</em>
                </>
              )}
            </h2>
            <p className="section-subtitle">
              {isSingle
                ? 'Explore upcoming explainers, experiments, and visual essays on my channel.'
                : 'Follow along for experiments, visual stories, notes, and builds.'}
            </p>
          </div>
        </Reveal>

        <div className={gridClass}>
          {socialLinks.map((social, idx) => (
            <Reveal key={social.id} delayMs={idx * 55}>
              <a
                id={`social-card-${social.id}`}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-surface glass-interactive tint-${social.tint} social-card`}
                aria-label={`${social.label} ${social.handle} (opens in a new tab)`}
              >
                {isSingle ? (
                  <>
                    <div className={`social-icon-wrap icon-chip--${social.tint}`}>
                      <SocialBrandIcon platform={social.platform} size={24} />
                    </div>
                    <div className="social-card-body">
                      <h3 className="social-name">{social.label}</h3>
                      <p className="social-handle">{social.handle}</p>
                      <p className="social-desc">{social.description}</p>
                    </div>
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.8}
                      className="social-arrow"
                      aria-hidden="true"
                    />
                  </>
                ) : (
                  <>
                    <div className="social-card-top">
                      <div className="social-icon-wrap">
                        <SocialBrandIcon platform={social.platform} size={20} />
                      </div>
                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.8}
                        className="social-arrow"
                        aria-hidden="true"
                      />
                    </div>

                    <div>
                      <h3 className="social-name">{social.label}</h3>
                      <p className="social-handle">{social.handle}</p>
                    </div>

                    <p className="social-desc">{social.description}</p>
                  </>
                )}
              </a>
            </Reveal>
          ))}
        </div>

        {socialLinks.length < 5 && (
          <Reveal delayMs={100}>
            <p className="socials-note">
              Additional social profiles (Instagram, LinkedIn, X, and GitHub) will be added here soon.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
