import { interests } from '../../data/interests';
import { DynamicIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Interests.css';

export function Interests() {
  return (
    <section id="interests" className="section" aria-labelledby="interests-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">04 / Areas of Interest</span>
            <h2 id="interests-heading" className="section-title">
              Ideas I love <em className="serif-accent">to explore.</em>
            </h2>
            <p className="section-subtitle">
              Following curiosity wherever engineering, science, human behaviour, culture,
              and visual storytelling intersect.
            </p>
          </div>
        </Reveal>

        <div className="interests-grid">
          {interests.map((item, idx) => (
            <Reveal key={item.id} delayMs={(idx % 4) * 55}>
              <article className={`glass-surface glass-interactive tint-${item.tint} interest-card`}>
                <div className={`interest-icon icon-chip--${item.tint}`}>
                  <DynamicIcon name={item.icon} size={20} />
                </div>
                <h3 className="interest-title">{item.title}</h3>
                <p className="interest-desc">{item.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
