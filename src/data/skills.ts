import type { Skill } from '../types';

export const skills: Skill[] = [
  // Frontend
  {
    name: 'React',
    level: 95,
    category: 'Frontend',
    icon: '⚛️',
  },
  {
    name: 'TypeScript',
    level: 90,
    category: 'Frontend',
    icon: '📘',
  },
  {
    name: 'Tailwind CSS',
    level: 92,
    category: 'Frontend',
    icon: '🎨',
  },
  {
    name: 'Next.js',
    level: 88,
    category: 'Frontend',
    icon: '▲',
  },

  // Backend
  {
    name: 'Node.js',
    level: 85,
    category: 'Backend',
    icon: '🟢',
  },
  {
    name: 'Python',
    level: 80,
    category: 'Backend',
    icon: '🐍',
  },
  {
    name: 'PostgreSQL',
    level: 82,
    category: 'Backend',
    icon: '🐘',
  },

  // Tools
  {
    name: 'Git',
    level: 93,
    category: 'Tools',
    icon: '📦',
  },
  {
    name: 'Docker',
    level: 78,
    category: 'Tools',
    icon: '🐳',
  },
  {
    name: 'Figma',
    level: 87,
    category: 'Tools',
    icon: '🎯',
  },
];

export const skillCategories = ['Frontend', 'Backend', 'Tools'];
