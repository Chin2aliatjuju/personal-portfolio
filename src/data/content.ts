import type { ContentShowcaseItem } from '../types/portfolio';

/**
 * Editable YouTube and Instagram content showcase.
 * These entries are clearly marked as 'upcoming' channel slots — replace them
 * with your published videos, thumbnails, descriptions, and direct URLs anytime.
 */
export const contentItems: ContentShowcaseItem[] = [
  {
    id: 'slot-engineering',
    title: 'Engineering & Emerging Tech Breakdowns',
    platform: 'YouTube',
    category: 'Engineering & Tech',
    description:
      'Upcoming long-form visual explainers covering electrical concepts, circuits, power systems, and practical technology ideas.',
    thumbnail: './assets/content-engineering.webp',
    thumbnailAlt: 'Minimalist electronics workbench with copper coils, lens, and white circuit board',
    status: 'upcoming',
    tint: 'blue',
  },
  {
    id: 'slot-filmmaking',
    title: 'Visual Storytelling & Creative Reels',
    platform: 'Instagram',
    category: 'Filmmaking',
    description:
      'Upcoming short-form cinematography experiments, editing breakdowns, framing studies, and AI-assisted visual production.',
    thumbnail: './assets/content-filmmaking.webp',
    thumbnailAlt: 'Cinema prime lens beside an optical prism casting soft pastel reflections',
    status: 'upcoming',
    tint: 'peach',
  },
  {
    id: 'slot-science',
    title: 'Science, Ideas & How the World Works',
    platform: 'YouTube',
    category: 'Science & Ideas',
    description:
      'Upcoming essays exploring physics, space, artificial intelligence, human psychology, history, and systems thinking.',
    thumbnail: './assets/content-science.webp',
    thumbnailAlt: 'Translucent frosted glass optical rings and spheres refracting pastel light',
    status: 'upcoming',
    tint: 'lavender',
  },
];
