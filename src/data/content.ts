import type { ContentShowcaseItem } from '../types/portfolio';

/**
 * YouTube content showcase.
 * Replace or add new published videos with direct URLs anytime.
 * Once you create an Instagram account, add items with platform: 'Instagram'
 * and the Instagram filter & profile button will appear automatically.
 */
export const contentItems: ContentShowcaseItem[] = [
  {
    id: 'slot-engineering',
    title: 'Engineering & Emerging Tech Breakdowns',
    platform: 'YouTube',
    category: 'Engineering & Tech',
    description:
      'Upcoming visual explainers covering electrical concepts, circuits, power systems, and practical technology ideas.',
    thumbnail: './assets/content-engineering.webp',
    thumbnailAlt: 'Minimalist electronics workbench with copper coils, lens, and white circuit board',
    url: 'https://www.youtube.com/@macoonoasprena',
    status: 'upcoming',
    tint: 'blue',
  },
  {
    id: 'slot-filmmaking',
    title: 'Visual Storytelling & Filmmaking Studies',
    platform: 'YouTube',
    category: 'Filmmaking',
    description:
      'Upcoming cinematography experiments, editing breakdowns, framing studies, and AI-assisted visual production.',
    thumbnail: './assets/content-filmmaking.webp',
    thumbnailAlt: 'Cinema prime lens beside an optical prism casting soft pastel reflections',
    url: 'https://www.youtube.com/@macoonoasprena',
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
    url: 'https://www.youtube.com/@macoonoasprena',
    status: 'upcoming',
    tint: 'lavender',
  },
];
