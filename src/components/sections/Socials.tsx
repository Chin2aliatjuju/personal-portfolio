import { ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../../data/socials';
import { SocialBrandIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Socials.css';

export function Socials() {
  return (
    <section id="social" className="section" aria-labelledby="social-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Social Media</span>
            <h2 id="social-heading" className="section-title">
              Connect across platforms.
            </h2>
            <p className="section-subtitle">
              Follow along for experiments, visual stories, notes, and builds. All links
              open in a new tab and are editable in src/data/socials.ts.
            </p>
          </div>
        </Reveal>

        <div className="socials-grid">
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
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
