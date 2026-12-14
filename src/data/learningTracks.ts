import {
  BookOpen,
  Boxes,
  BrainCircuit,
  Compass,
  GraduationCap,
  Languages,
  Layers3,
  MessageSquareText,
  Sparkles,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export interface LearningTrack {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All levels';
  accent: string;
  gradient: string;
  targetId: string;
  outcomes: string[];
}

export const learningTracks: LearningTrack[] = [
  {
    id: 'foundations',
    number: '01',
    title: 'AI Foundations',
    subtitle: 'Start here if AI still feels like magic',
    description: 'Build intuition with everyday examples before touching a single formula.',
    icon: Compass,
    duration: '12 min',
    level: 'Beginner',
    accent: 'text-blue-600',
    gradient: 'from-blue-500 to-cyan-500',
    targetId: 'what-is-ai',
    outcomes: ['Pattern matching', 'What AI is not', 'Everyday examples'],
  },
  {
    id: 'core-concepts',
    number: '02',
    title: 'Core Concepts',
    subtitle: 'AI, ML, DL and GenAI—finally untangled',
    description: 'See how the major ideas nest inside each other with an interactive family tree.',
    icon: Layers3,
    duration: '18 min',
    level: 'Beginner',
    accent: 'text-violet-600',
    gradient: 'from-violet-500 to-purple-500',
    targetId: 'family-tree',
    outcomes: ['AI family tree', 'Learning types', 'Neural networks'],
  },
  {
    id: 'generative-ai',
    number: '03',
    title: 'Generative AI',
    subtitle: 'Understand the technology behind ChatGPT',
    description: 'Explore text, image, and audio generation through a hands-on simulator.',
    icon: Sparkles,
    duration: '16 min',
    level: 'Beginner',
    accent: 'text-orange-600',
    gradient: 'from-orange-500 to-rose-500',
    targetId: 'generative-ai',
    outcomes: ['LLMs explained', 'Output types', 'Prompt preview'],
  },
  {
    id: 'prompting',
    number: '04',
    title: 'Prompting & RAG',
    subtitle: 'Get reliable answers, not vague ones',
    description: 'Learn prompting styles and watch retrieval-augmented generation work step by step.',
    icon: MessageSquareText,
    duration: '20 min',
    level: 'Intermediate',
    accent: 'text-emerald-600',
    gradient: 'from-emerald-500 to-teal-500',
    targetId: 'prompting-rag',
    outcomes: ['Zero & few-shot', 'Chain-of-thought', 'RAG workflow'],
  },
  {
    id: 'glossary',
    number: '05',
    title: 'Visual Glossary',
    subtitle: '85+ terms in plain language',
    description: 'Track your progress through a structured roadmap instead of a random dictionary.',
    icon: BrainCircuit,
    duration: 'Self-paced',
    level: 'All levels',
    accent: 'text-amber-600',
    gradient: 'from-amber-500 to-orange-500',
    targetId: 'deeper',
    outcomes: ['12 sections', 'Progress tracking', 'Bookmarks & quiz'],
  },
  {
    id: 'multilingual',
    number: '06',
    title: 'Learn in Your Language',
    subtitle: '8 languages, native-style explanations',
    description: 'Switch between English, Hindi, Telugu, Marathi, Tamil, Urdu, Roman Urdu, and Hinglish.',
    icon: Languages,
    duration: 'Anytime',
    level: 'All levels',
    accent: 'text-pink-600',
    gradient: 'from-pink-500 to-fuchsia-500',
    targetId: 'hero',
    outcomes: ['RTL support', 'Local analogies', 'Audio narration'],
  },
];

export const featureHighlights = [
  {
    icon: BookOpen,
    title: 'Zero-math explanations',
    description: 'Every idea starts with a story you already know.',
  },
  {
    icon: GraduationCap,
    title: 'Structured pathway',
    description: 'Lessons build on each other in the right order.',
  },
  {
    icon: Boxes,
    title: 'Interactive visuals',
    description: 'Click, flip, and explore—rather than just scroll.',
  },
  {
    icon: Workflow,
    title: 'Practical workflows',
    description: 'Take prompting and RAG patterns into real work.',
  },
];
