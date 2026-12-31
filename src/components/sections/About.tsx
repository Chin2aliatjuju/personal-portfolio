import { profile } from '../../data/profile';
import { DynamicIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './About.css';

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">01 / About Me</span>
            <h2 id="about-heading" className="section-title">
              Curious across engineering,{' '}
              <em className="serif-accent">ideas, and visual craft.</em>
            </h2>
            <p className="section-subtitle">
              Blending technical rigor with wide-ranging curiosity about how technology,
              people, and stories connect.
            </p>
          </div>
        </Reveal>

        <div className="about-layout">
          <Reveal delayMs={60}>
            <article className="glass-surface tint-neutral about-story">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </article>
          </Reveal>

          <div className="about-pillars">
            {profile.aboutPillars.map((pillar, idx) => (
              <Reveal key={pillar.title} delayMs={100 + idx * 60}>
                <div className={`glass-surface glass-interactive tint-${pillar.tint} pillar-card`}>
                  <div className={`pillar-icon icon-chip--${pillar.tint}`}>
                    <DynamicIcon name={pillar.icon} size={20} />
                  </div>
                  <div>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-desc">{pillar.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
