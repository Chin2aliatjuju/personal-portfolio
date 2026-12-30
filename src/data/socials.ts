import type { SocialLink } from '../types/portfolio';

/**
 * Editable social media profiles.
 * Replace each placeholder URL and handle with your real profile link.
 */
export const socialLinks: SocialLink[] = [
  {
    id: 'youtube',
    platform: 'YouTube',
    label: 'YouTube',
    handle: '@your-channel',
    url: 'https://www.youtube.com/@your-channel',
    description: 'Long-form explainers, tech, and visual essays',
    tint: 'pink',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    platform: 'Instagram',
    label: 'Instagram',
    handle: '@your-handle',
    url: 'https://www.instagram.com/your-handle/',
    description: 'Short-form reels, cinematography, and snapshots',
    tint: 'peach',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    platform: 'LinkedIn',
    label: 'LinkedIn',
    handle: 'in/your-profile',
    url: 'https://www.linkedin.com/in/your-profile/',
    description: 'Education, career updates, and professional network',
    tint: 'blue',
    isPlaceholder: true,
  },
  {
    id: 'x',
    platform: 'X',
    label: 'X',
    handle: '@your-handle',
    url: 'https://x.com/your-handle',
    description: 'Notes on engineering, AI, business, and ideas',
    tint: 'lavender',
    isPlaceholder: true,
  },
  {
    id: 'github',
    platform: 'GitHub',
    label: 'GitHub',
    handle: '@your-username',
    url: 'https://github.com/your-username',
    description: 'Code experiments, scripts, and upcoming projects',
    tint: 'mint',
    isPlaceholder: true,
  },
];

export const getSocialById = (id: SocialLink['id']) =>
  socialLinks.find((item) => item.id === id);
