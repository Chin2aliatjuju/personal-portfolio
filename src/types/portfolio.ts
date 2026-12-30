export type PastelTint = 'lavender' | 'blue' | 'mint' | 'peach' | 'pink' | 'neutral';

export type ProjectCategory =
  | 'All'
  | 'Engineering'
  | 'Software & AI'
  | 'Creative'
  | 'Business';

export type ContentPlatform = 'YouTube' | 'Instagram';

export interface ProfileData {
  name: string;
  monogram: string;
  headline: string;
  introduction: string;
  location: string;
  email: string;
  photoUrl: string;
  photoAlt: string;
  photoIsPlaceholder: boolean;
  resumeUrl: string;
  resumeFileName: string;
  aboutParagraphs: string[];
  aboutPillars: Array<{
    title: string;
    description: string;
    icon: string;
    tint: PastelTint;
  }>;
  footerTagline: string;
  copyrightYear: number;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  summary: string;
  highlights: string[];
  isUpcoming?: boolean;
  tint: PastelTint;
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  tint: PastelTint;
  skills: Array<{
    name: string;
    context: string;
  }>;
}

export interface InterestItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tint: PastelTint;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  image?: string;
  imageAlt?: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  year?: string;
}

export interface ContentShowcaseItem {
  id: string;
  title: string;
  platform: ContentPlatform;
  category: string;
  description: string;
  thumbnail: string;
  thumbnailAlt: string;
  url?: string;
  status: 'published' | 'upcoming';
  tint: PastelTint;
}

export type SocialPlatform = 'YouTube' | 'Instagram' | 'LinkedIn' | 'X' | 'GitHub';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  handle: string;
  url: string;
  description: string;
  tint: PastelTint;
  isPlaceholder?: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

/* -------------------------------------------------------------------------- */
/* Future Expansion Types — ready when you want to add new portfolio modules. */
/* -------------------------------------------------------------------------- */

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  tags: string[];
  slug: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  duration: string;
  summary: string;
  skills: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface LearningJournalEntry {
  id: string;
  topic: string;
  date: string;
  note: string;
  category: string;
}

export interface CaseStudyItem {
  id: string;
  title: string;
  domain: string;
  summary: string;
  publishedAt?: string;
}
