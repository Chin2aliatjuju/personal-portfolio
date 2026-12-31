import type { ProfileData } from '../types/portfolio';

/**
 * Editable personal profile information.
 * Update your email or other details here anytime.
 */
export const profile: ProfileData = {
  name: 'Lingaraj Pradhan',
  monogram: 'LP',
  headline: 'Engineer by Education. Explorer by Curiosity. Creator by Passion.',
  introduction:
    "I'm an Electrical and Computer Engineering graduate passionate about science, emerging technologies, business, creative media and understanding how the world works.",
  location: 'Cuttack, Odisha, India',
  // Replace with the public professional email you'd like visitors to see.
  email: 'your.email@example.com',
  // Cache-busted path so browsers immediately load your updated photograph.
  photoUrl: './assets/portrait.webp?v=2',
  photoAlt: 'Portrait of Lingaraj Pradhan, Electrical and Computer Engineering graduate',
  photoIsPlaceholder: false,
  // Replace public/resume.pdf anytime with a newer PDF resume.
  resumeUrl: './resume.pdf',
  resumeFileName: 'Lingaraj-Pradhan-Resume.pdf',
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
