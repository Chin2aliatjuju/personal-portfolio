import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { contentItems } from '../../data/content';
import { getSocialById } from '../../data/socials';
import type { ContentPlatform } from '../../types/portfolio';
import { SocialBrandIcon } from '../icons/BrandIcons';
import { Reveal } from '../ui/Reveal';
import './ContentCreation.css';

type FilterValue = 'All' | ContentPlatform;

export function ContentCreation() {
  const [filter, setFilter] = useState<FilterValue>('All');
  const youtube = getSocialById('youtube');
  const instagram = getSocialById('instagram');

  const availablePlatforms = Array.from(
    new Set(contentItems.map((item) => item.platform))
  ) as ContentPlatform[];
  const showPlatformFilters = availablePlatforms.length > 1;

  const visibleItems =
    filter === 'All'
      ? contentItems
      : contentItems.filter((item) => item.platform === filter);

  return (
    <section id="content" className="section" aria-labelledby="content-heading">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-eyebrow">06 / Content Creation</span>
            <h2 id="content-heading" className="section-title">
              {instagram ? (
                <>
                  YouTube &amp; Instagram <em className="serif-accent">showcase.</em>
                </>
              ) : (
                <>
                  YouTube <em className="serif-accent">showcase.</em>
                </>
              )}
            </h2>
            <p className="section-subtitle">
              A home for visual essays, engineering explainers, filmmaking studies, and
              ideas about how the world works.
            </p>
          </div>
        </Reveal>

        <Reveal delayMs={40}>
          <div className="content-header-row">
            {showPlatformFilters ? (
              <div className="content-filters" role="group" aria-label="Filter content by platform">
                {(['All', ...availablePlatforms] as FilterValue[]).map((value) => (
                  <button
                    key={value}
                    id={`content-filter-${value.toLowerCase()}`}
                    type="button"
                    className="filter-pill"
                    aria-pressed={filter === value}
                    onClick={() => setFilter(value)}
                  >
                    {value !== 'All' && <SocialBrandIcon platform={value} size={15} />}
                    <span>{value}</span>
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}

            <div className="content-channel-links">
              {youtube && (
                <a
                  id="content-youtube-channel"
                  href={youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <SocialBrandIcon platform="YouTube" size={17} />
                  <span>Visit YouTube Channel</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
              {instagram && (
                <a
                  id="content-instagram-profile"
                  href={instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-glass"
                >
                  <SocialBrandIcon platform="Instagram" size={17} />
                  <span>Instagram Profile</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        <div className="content-grid">
          {visibleItems.map((item) => {
            const fallbackUrl = item.platform === 'YouTube' ? youtube?.url : instagram?.url;
            const targetUrl = item.url || fallbackUrl;

            return (
              <article
                key={item.id}
                className={`glass-surface glass-interactive tint-${item.tint} content-card filter-enter`}
              >
                <div className="content-thumb-wrap">
                  <img
                    src={item.thumbnail}
                    alt={item.thumbnailAlt}
                    width={1200}
                    height={675}
                    decoding="async"
                    className="content-thumb"
                  />
                </div>
                <div className="content-body">
                  <div className="content-meta">
                    <span className="content-platform">
                      <SocialBrandIcon platform={item.platform} size={15} />
                      <span>{item.platform}</span>
                    </span>
                    <span className="content-status">
                      {item.status === 'upcoming' ? 'Upcoming Series' : 'Featured'}
                    </span>
                  </div>

                  <h3 className="content-title">{item.title}</h3>
                  <p className="content-desc">{item.description}</p>

                  <div className="content-footer">
                    <span>{item.category}</span>
                    {targetUrl && (
                      <a
                        href={targetUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="content-watch-link"
                      >
                        <span>{item.status === 'upcoming' ? 'Visit channel' : 'Watch'}</span>
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
