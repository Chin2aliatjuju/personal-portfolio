import type { SkillGroup } from '../types/portfolio';

/**
 * Editable skills organized by discipline.
 * No arbitrary proficiency percentages — each item focuses on real domain context.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: 'engineering',
    title: 'Engineering',
    subtitle: 'Core electrical foundations, systems intuition, and practical diagnostics.',
    icon: 'Zap',
    tint: 'mint',
    skills: [
      { name: 'Electrical fundamentals', context: 'Core theory, units, and principles' },
      { name: 'AC/DC circuits', context: 'Analysis, behaviour, and networks' },
      { name: 'Transformers', context: 'Operation, losses, and regulation' },
      { name: 'Power systems', context: 'Generation, transmission, and distribution' },
      { name: 'Electrical troubleshooting', context: 'Systematic fault tracing and checks' },
      { name: 'AutoCAD Electrical basics', context: 'Schematic reading and drafting basics' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Structured thinking across general-purpose languages and the web.',
    icon: 'Code2',
    tint: 'lavender',
    skills: [
      { name: 'Python', context: 'Scripting, logic, and AI workflows' },
      { name: 'Java', context: 'Object-oriented programming fundamentals' },
      { name: 'C', context: 'Procedural programming and low-level basics' },
      { name: 'HTML', context: 'Semantic web document structure' },
      { name: 'CSS', context: 'Responsive layouts and modern styling' },
    ],
  },
  {
    id: 'creative',
    title: 'Creative',
    subtitle: 'Visual storytelling from camera framing to modern post-production.',
    icon: 'Clapperboard',
    tint: 'peach',
    skills: [
      { name: 'Adobe Premiere Pro', context: 'Timeline editing and narrative pacing' },
      { name: 'DaVinci Resolve', context: 'Color grading, editing, and finishing' },
      { name: 'CapCut', context: 'Agile short-form editing workflows' },
      { name: 'Video editing', context: 'Story structure, rhythm, and sound sync' },
      { name: 'Cinematography', context: 'Composition, framing, and lighting sense' },
      { name: 'Content creation', context: 'Scripting, visual planning, and delivery' },
      { name: 'AI-assisted video production', context: 'Modern generative and workflow tools' },
    ],
  },
  {
    id: 'business-digital',
    title: 'Business & Digital',
    subtitle: 'Understanding audiences, strategy, research, and leverage through AI.',
    icon: 'BarChart3',
    tint: 'blue',
    skills: [
      { name: 'Digital marketing fundamentals', context: 'Channels, positioning, and funnels' },
      { name: 'Social media strategy', context: 'Format fit, consistency, and distribution' },
      { name: 'Content research', context: 'Topic discovery, framing, and synthesis' },
      { name: 'Consumer psychology', context: 'Attention, trust, and decision triggers' },
      { name: 'Business research', context: 'Market patterns and strategic analysis' },
      { name: 'AI productivity tools', context: 'Research, writing, and workflow leverage' },
    ],
  },
];
