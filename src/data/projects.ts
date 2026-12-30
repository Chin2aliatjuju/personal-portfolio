import type { ProjectCategory, ProjectItem } from '../types/portfolio';

export const projectCategories: ProjectCategory[] = [
  'All',
  'Engineering',
  'Software & AI',
  'Creative',
  'Business',
];

/**
 * Editable projects showcase.
 * Intentionally left empty so no fictional work is displayed.
 *
 * To add a project, copy the template below and paste it inside the array:
 *
 * {
 *   id: 'my-first-project',
 *   title: 'Your Project Title',
 *   category: 'Engineering', // 'Engineering' | 'Software & AI' | 'Creative' | 'Business'
 *   description: 'Short summary explaining what you built and what you learned.',
 *   image: './assets/your-project-image.webp',
 *   imageAlt: 'Screenshot or photograph of Your Project Title',
 *   technologies: ['Python', 'AutoCAD Electrical'],
 *   githubUrl: 'https://github.com/your-handle/your-repo',
 *   liveUrl: 'https://your-live-demo.com',
 *   year: '2026',
 * }
 */
export const projects: ProjectItem[] = [];
