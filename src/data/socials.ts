import type { SocialLink } from '../types/portfolio';

/**
 * Active social media profiles.
 * Currently showing YouTube only — uncomment the entries below and paste your
 * real URLs whenever you create those accounts.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    label: 'YouTube',
    handle: '@macoonoasprena',
    url: 'https://www.youtube.com/@macoonoasprena',
    description: 'Explainers, emerging technology, ideas, and visual storytelling',
    tint: 'pink',
  },
  /*
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Instagram',
    handle: '@your-handle',
    url: 'https://www.instagram.com/your-handle/',
    description: 'Short-form reels, cinematography, and snapshots',
    tint: 'peach',
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    label: 'LinkedIn',
    handle: 'in/your-profile',
    url: 'https://www.linkedin.com/in/your-profile/',
    description: 'Education, career updates, and professional network',
    tint: 'blue',
  },
  {
    id: 'x',
    platform: 'X',
    label: 'X',
    handle: '@your-handle',
    url: 'https://x.com/your-handle',
    description: 'Notes on engineering, AI, business, and ideas',
    tint: 'lavender',
  },
  {
    id: 'github',
    platform: 'GitHub',
    label: 'GitHub',
    handle: '@your-username',
    url: 'https://github.com/your-username',
    description: 'Code experiments, scripts, and upcoming projects',
    tint: 'mint',
  },
  */
];

export const getSocialById = (id: SocialLink['id']) =>
  socialLinks.find((item) => item.id === id);
