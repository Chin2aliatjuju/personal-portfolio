import type { EducationEntry } from '../types/portfolio';

/**
 * Editable education timeline.
 * Add postgraduate programs, diplomas, or major certifications right here.
 */
export const educationEntries: EducationEntry[] = [
  {
    id: 'btech-ece',
    degree: 'B.Tech in Electrical and Computer Engineering',
    institution: 'ABIT, Cuttack, Odisha',
    location: 'Cuttack, Odisha, India',
    duration: '2022–2025',
    summary:
      'Built a strong multidisciplinary foundation spanning core electrical engineering principles, power systems, circuit analysis, and foundational programming.',
    highlights: [
      'Electrical fundamentals, AC/DC circuits & transformers',
      'Power systems & electrical troubleshooting',
      'AutoCAD Electrical basics',
      'Foundational programming in C, Java, Python, HTML & CSS',
    ],
    tint: 'blue',
  },
  {
    id: 'next-chapter',
    degree: 'Continuous Learning & Future Certifications',
    institution: 'Self-Directed Exploration',
    location: 'Open Roadmap',
    duration: '2025 & Beyond',
    summary:
      'Reserved space for future certifications, specialized coursework, AI experiments, and postgraduate milestones as the journey unfolds.',
    highlights: [
      'Placeholder for upcoming certifications',
      'Ongoing study in AI, filmmaking & digital strategy',
    ],
    isUpcoming: true,
    tint: 'lavender',
  },
];
