import { Calendar, GraduationCap } from 'lucide-react';
import { educationEntries } from '../../data/education';
import { Reveal } from '../ui/Reveal';
import './Education.css';

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">02 / Education</span>
            <h2 id="education-heading" className="section-title">
              Academic <em className="serif-accent">foundation.</em>
            </h2>
            <p className="section-subtitle">
              Where formal engineering fundamentals met lifelong curiosity across technology,
              science, and creative disciplines.
            </p>
          </div>
        </Reveal>

        <div className="timeline">
          {educationEntries.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 90}>
              <div className="timeline-item">
                <div
                  className={`timeline-node ${entry.isUpcoming ? 'is-upcoming' : ''}`}
                  aria-hidden="true"
                />
                <article
                  className={`glass-surface glass-interactive tint-${entry.tint} timeline-card ${
                    entry.isUpcoming ? 'is-upcoming' : ''
                  }`}
                >
                  <div className="timeline-top">
                    <div>
                      <h3 className="timeline-degree">{entry.degree}</h3>
                      <p className="timeline-institution">
                        <GraduationCap size={17} strokeWidth={1.8} aria-hidden="true" />
                        <span>{entry.institution}</span>
                      </p>
                    </div>

                    <span className="timeline-duration">
                      <Calendar size={14} strokeWidth={1.8} aria-hidden="true" />
                      <span>{entry.duration}</span>
                    </span>
                  </div>

                  <p className="timeline-summary">{entry.summary}</p>

                  {entry.highlights.length > 0 && (
                    <ul className="timeline-highlights">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
