import type {
  BlogPost,
  CaseStudyItem,
  CertificationItem,
  ExperienceItem,
  LearningJournalEntry,
  TestimonialItem,
} from '../types/portfolio';

/**
 * Future Expansion Modules
 * Toggle any flag to `true` and populate its array below as you grow your portfolio.
 */
export const featureFlags = {
  blog: false,
  aiExperiments: false,
  businessCaseStudies: false,
  certifications: false,
  workExperience: false,
  testimonials: false,
  newsletter: false,
  learningJournal: false,
};

export const blogPosts: BlogPost[] = [];
export const businessCaseStudies: CaseStudyItem[] = [];
export const certifications: CertificationItem[] = [];
export const workExperience: ExperienceItem[] = [];
export const testimonials: TestimonialItem[] = [];
export const learningJournal: LearningJournalEntry[] = [];

export const roadmapModules = [
  'Personal Blog',
  'Engineering Projects',
  'AI Experiments',
  'Business Case Studies',
  'Certifications',
  'Work Experience',
  'Testimonials',
  'Newsletter',
  'Learning Journal',
];
