import type { TrackDefinition } from './types';

/**
 * Track and course hierarchy.
 *
 * Articles live as Markdown files in `src/content/<lang>/<track>/<course>/<slug>.md`.
 * This catalog only holds the editable hierarchy metadata; article metadata
 * (chapter, order, difficulty) comes from each file's frontmatter.
 */
export const trackCatalog: TrackDefinition[] = [
  {
    slug: 'ai-foundations',
    title: { en: 'AI Foundations', hi: 'AI की बुनियाद' },
    description: {
      en: 'Start from zero. Understand what AI really is, how learning from data works, and the intuition behind neural networks.',
      hi: 'शून्य से शुरू करें। समझें कि AI वास्तव में क्या है और मशीनें डेटा से कैसे सीखती हैं।',
    },
    icon: 'sparkles',
    accent: 'teal',
    courses: [
      {
        slug: 'ai-fundamentals',
        title: { en: 'AI Fundamentals', hi: 'AI की मूल बातें' },
        description: {
          en: 'A beginner-safe tour of artificial intelligence, pattern recognition, and the first mental model of a neural network.',
          hi: 'कृत्रिम बुद्धिमत्ता, पैटर्न पहचान और न्यूरल नेटवर्क की पहली समझ के लिए शुरुआती कोर्स।',
        },
        level: 'Beginner',
        order: 1,
      },
      {
        slug: 'ai-in-daily-life',
        title: { en: 'AI in Daily Life', hi: 'रोज़मर्रा की ज़िंदगी में AI' },
        description: {
          en: 'Find the AI already around you: recommendations, search ranking, voice assistants, and the moments where it quietly gets things wrong.',
          hi: 'आपके आस-पास पहले से मौजूद AI: सुझाव, सर्च रैंकिंग, वॉइस असिस्टेंट और वे मौके जब वह चुपचाप गलत होता है।',
        },
        level: 'Beginner',
        order: 2,
      },
    ],
  },
  {
    slug: 'machine-learning',
    title: { en: 'Machine Learning', hi: 'मशीन लर्निंग' },
    description: {
      en: 'Learn how models turn examples into predictions, how to compare supervised and unsupervised learning, and how to evaluate results honestly.',
    },
    icon: 'brain',
    accent: 'emerald',
    courses: [
      {
        slug: 'ml-essentials',
        title: { en: 'Machine Learning Essentials', hi: 'मशीन लर्निंग की मूल बातें' },
        description: {
          en: 'The core ideas behind modern ML: labelled and unlabelled data, training, testing, and avoiding false confidence.',
          hi: 'आधुनिक ML के मूल विचार: लेबल वाला डेटा, ट्रेनिंग, टेस्टिंग और झूठे भरोसे से बचना।',
        },
        level: 'Beginner',
        order: 1,
      },
    ],
  },
  {
    slug: 'generative-ai',
    title: { en: 'Generative AI & LLMs', hi: 'जनरेटिव AI और LLM' },
    description: {
      en: 'Go inside large language models, learn practical prompting, and see how retrieval grounds answers in real sources.',
    },
    icon: 'bot',
    accent: 'cyan',
    courses: [
      {
        slug: 'genai-builders',
        title: { en: 'Generative AI for Builders', hi: 'बिल्डर्स के लिए जनरेटिव AI' },
        description: {
          en: 'How next-token prediction works, how to write prompts that behave, and how RAG keeps answers factual.',
          hi: 'नेक्स्ट-टोकन प्रेडिक्शन, बेहतर प्रॉम्प्ट और RAG से जवाबों को तथ्यपरक रखना।',
        },
        level: 'Intermediate',
        order: 1,
      },
    ],
  },
];

/** Canonical language folders that may contain translated articles. */
export const CONTENT_LANGUAGES = [
  'en',
  'hi',
  'te',
  'mr',
  'ta',
  'ur',
  'roman_ur',
  'hinglish',
] as const;

export type ContentLanguage = (typeof CONTENT_LANGUAGES)[number];

/** `hyd` is an alias for Hinglish in the language picker. */
export function resolveContentLanguage(lang: string): ContentLanguage {
  if (lang === 'hyd') return 'hinglish';
  return (CONTENT_LANGUAGES as readonly string[]).includes(lang)
    ? (lang as ContentLanguage)
    : 'en';
}
