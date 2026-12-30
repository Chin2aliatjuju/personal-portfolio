import type { ProfileData } from '../types/portfolio';

/**
 * Editable personal profile information.
 * Replace placeholder values (like name, email, and photo) with your real details.
 */
export const profile: ProfileData = {
  name: '[YOUR NAME]',
  monogram: 'YN',
  headline: 'Engineer by Education. Explorer by Curiosity. Creator by Passion.',
  introduction:
    "I'm an Electrical and Computer Engineering graduate passionate about science, emerging technologies, business, creative media and understanding how the world works.",
  location: 'Odisha, India',
  email: 'your.email@example.com',
  // Replace public/assets/portrait.webp with your own professional photo (or update this path).
  photoUrl: './assets/portrait.webp',
  photoAlt: 'Portrait placeholder for [YOUR NAME] — replace with your own photograph in public/assets/portrait.webp',
  photoIsPlaceholder: true,
  // Replace public/resume.pdf with your final resume PDF anytime.
  resumeUrl: './resume.pdf',
  resumeFileName: 'Resume-Placeholder.pdf',
  aboutParagraphs: [
    'My foundation lies in Electrical and Computer Engineering, shaped during my B.Tech at ABIT, Cuttack, Odisha (2022–2025). Engineering taught me how to think from first principles—breaking complex systems down into fundamentals, signals, circuits, and structured logic.',
    'Beyond hardware and code, I am deeply curious about science, space, physics, and emerging technologies—especially how artificial intelligence is reshaping the way we learn, design, and solve problems.',
    'I am equally drawn to the human and strategic side of the world: entrepreneurship, business dynamics, psychology, philosophy, and critical thinking. I enjoy exploring how ideas take shape, why people make decisions, and how history and geopolitics influence the future.',
    'Creativity ties all of these threads together. Through filmmaking, video editing, cinematography, and visual storytelling, I aim to translate complex ideas into engaging stories that feel thoughtful, clear, and memorable.',
  ],
  aboutPillars: [
    {
      title: 'Engineering Mindset',
      description: 'Grounded in electrical fundamentals, circuits, power systems, and analytical problem solving.',
      icon: 'Cpu',
      tint: 'blue',
    },
    {
      title: 'Interdisciplinary Curiosity',
      description: 'Connecting science, physics, AI, psychology, philosophy, and world affairs to see the bigger picture.',
      icon: 'Compass',
      tint: 'lavender',
    },
    {
      title: 'Visual Storytelling',
      description: 'Combining cinematography, editing craft, and AI-assisted workflows to communicate ideas clearly.',
      icon: 'Film',
      tint: 'peach',
    },
    {
      title: 'Strategic Perspective',
      description: 'Studying entrepreneurship, consumer behaviour, digital media, and how thoughtful businesses grow.',
      icon: 'TrendingUp',
      tint: 'mint',
    },
  ],
  footerTagline: 'Always learning. Always exploring. Always building.',
  copyrightYear: 2026,
};
