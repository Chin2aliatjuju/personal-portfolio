import { useState } from 'react';
import { ArrowUpRight, Hammer } from 'lucide-react';
import { projectCategories, projects } from '../../data/projects';
import type { ProjectCategory } from '../../types/portfolio';
import { SocialBrandIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './Projects.css';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">Projects</span>
            <h2 id="projects-heading" className="section-title">
              Experiments &amp; builds.
            </h2>
            <p className="section-subtitle">
              A dedicated showcase ready for engineering projects, AI experiments, creative
              tools, and business case studies—filterable by category.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div
            className="projects-toolbar"
            role="group"
            aria-label="Filter projects by category"
          >
            {projectCategories.map((category) => (
              <button
                key={category}
                id={`project-filter-${category.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                type="button"
                className="filter-pill"
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {filteredProjects.length === 0 ? (
          <Reveal delayMs={80}>
            <div className="glass-surface tint-lavender projects-empty" role="status">
              <div className="projects-empty-icon" aria-hidden="true">
                <Hammer size={24} strokeWidth={1.75} />
              </div>
              <h3 className="projects-empty-title">
                Currently building. New experiments and projects coming soon.
              </h3>
              <p className="projects-empty-note">
                {activeCategory === 'All'
                  ? 'This space is intentionally kept free of placeholder work. As new builds are completed, they will appear here with images, tech stacks, GitHub repositories, and live links.'
                  : `No published ${activeCategory} projects yet. New experiments in this category will appear here as soon as they are ready.`}
              </p>
              <span className="projects-empty-meta">
                Editable in src/data/projects.ts
              </span>
            </div>
          </Reveal>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <Reveal key={project.id} delayMs={(idx % 3) * 65}>
                <article className="glass-surface glass-interactive tint-neutral project-card">
                  {project.image && (
                    <div className="project-thumb-wrap">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        loading="lazy"
                        decoding="async"
                        className="project-thumb"
                      />
                    </div>
                  )}
                  <div className="project-body">
                    <div className="project-meta">
                      <span>{project.category}</span>
                      {project.year && <span>{project.year}</span>}
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    {project.technologies.length > 0 && (
                      <div className="project-tech">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="project-tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                    {(project.githubUrl || project.liveUrl) && (
                      <div className="project-links">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <SocialBrandIcon platform="GitHub" size={16} />
                            <span>Source</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="project-link"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
