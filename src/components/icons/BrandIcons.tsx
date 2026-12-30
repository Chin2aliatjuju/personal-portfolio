import {
  BarChart3,
  BookOpen,
  Brain,
  Briefcase,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Film,
  Globe2,
  Orbit,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import type { SocialPlatform } from '../../types/portfolio';

interface IconProps {
  size?: number;
  className?: string;
}

export function DynamicIcon({ name, size = 20, className }: IconProps & { name: string }) {
  switch (name) {
    case 'Zap':
      return <Zap size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Code2':
      return <Code2 size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Clapperboard':
      return <Clapperboard size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'BarChart3':
      return <BarChart3 size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Cpu':
      return <Cpu size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Compass':
      return <Compass size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Film':
      return <Film size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Sparkles':
      return <Sparkles size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Orbit':
      return <Orbit size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Brain':
      return <Brain size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'BookOpen':
      return <BookOpen size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    case 'Globe2':
      return <Globe2 size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Sparkles size={size} className={className} strokeWidth={1.75} aria-hidden="true" />;
  }
}

export function SocialBrandIcon({
  platform,
  size = 20,
  className,
}: IconProps & { platform: SocialPlatform }) {
  switch (platform) {
    case 'YouTube':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="2.2"
            y="5"
            width="19.6"
            height="14"
            rx="4.2"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path d="M10.1 9.2L15.4 12L10.1 14.8V9.2Z" fill="currentColor" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="5.2"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17.2" cy="6.8" r="1.15" fill="currentColor" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M8 10.5V16.5M8 7.6V7.7M12 16.5V12.8C12 11.4 13 10.5 14.3 10.5C15.5 10.5 16.4 11.4 16.4 12.8V16.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'X':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M4.5 4L10.9 12.6L4.2 20H6.3L11.8 13.8L16.3 20H19.8L13.1 10.9L19.2 4H17.1L12.1 9.6L8 4H4.5Z"
            fill="currentColor"
          />
        </svg>
      );
    case 'GitHub':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.76 9 21.02C9.48 21.1 9.65 20.82 9.65 20.57C9.65 20.34 9.64 19.58 9.64 18.78C7.25 19.22 6.63 18.2 6.44 17.66C6.33 17.39 5.87 16.56 5.47 16.33C5.14 16.15 4.66 15.72 5.46 15.71C6.21 15.7 6.75 16.4 6.93 16.68C7.79 18.12 9.16 17.72 9.7 17.47C9.79 16.85 10.04 16.43 10.31 16.19C8.19 15.95 5.97 15.13 5.97 11.49C5.97 10.45 6.34 9.6 6.95 8.94C6.85 8.7 6.52 7.72 7.04 6.4C7.04 6.4 7.84 6.14 9.65 7.37C10.41 7.16 11.22 7.05 12.02 7.05C12.82 7.05 13.63 7.16 14.39 7.37C16.2 6.13 17 6.4 17 6.4C17.52 7.72 17.19 8.7 17.09 8.94C17.7 9.6 18.07 10.44 18.07 11.49C18.07 15.14 15.84 15.95 13.72 16.19C14.06 16.49 14.36 17.06 14.36 17.96C14.36 19.24 14.35 20.27 14.35 20.57C14.35 20.82 14.52 21.11 15 21.02C18.78 19.76 21.5 16.19 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}
