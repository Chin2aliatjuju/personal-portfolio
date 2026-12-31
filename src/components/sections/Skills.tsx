import { useState } from 'react';
import { skillGroups } from '../../data/skills';
import { DynamicIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Skills.css';

export function Skills() {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleGroups =
    selectedGroup === 'all'
      ? skillGroups
      : skillGroups.filter((group) => group.id === selectedGroup);

  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">03 / Skills</span>
            <h2 id="skills-heading" className="section-title">
              A cross-disciplinary <em className="serif-accent">toolkit.</em>
            </h2>
            <p className="section-subtitle">
              Foundational capabilities spanning electrical engineering, programming,
              filmmaking, and digital business strategy—presented cleanly without arbitrary
              ratings.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="skills-toolbar" role="group" aria-label="Filter skills by category">
            <button
              id="skills-filter-all"
              type="button"
              className="filter-pill"
              aria-pressed={selectedGroup === 'all'}
              onClick={() => setSelectedGroup('all')}
            >
              All Disciplines
            </button>
            {skillGroups.map((group) => (
              <button
                key={group.id}
                id={`skills-filter-${group.id}`}
                type="button"
                className="filter-pill"
                aria-pressed={selectedGroup === group.id}
                onClick={() => setSelectedGroup(group.id)}
              >
                <DynamicIcon name={group.icon} size={15} />
                <span>{group.title}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className={`skills-grid ${visibleGroups.length === 1 ? 'is-single' : ''}`}>
          {visibleGroups.map((group) => (
            <article
              key={group.id}
              className={`glass-surface glass-interactive tint-${group.tint} skill-group-card filter-enter`}
            >
              <div className="skill-group-header">
                <div className={`skill-group-icon icon-chip--${group.tint}`}>
                  <DynamicIcon name={group.icon} size={22} />
                </div>
                <div>
                  <h3 className="skill-group-title">{group.title}</h3>
                  <p className="skill-group-subtitle">{group.subtitle}</p>
                </div>
              </div>

              <ul className="skill-list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className="skill-item">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-context">{skill.context}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
