import { motion } from 'motion/react';
import ScrollProgressIndicator from '../components/ScrollProgressIndicator';
import Hero from '../components/Hero';
import LearningTracksSection from '../components/LearningTracksSection';
import WhatIsAI from '../components/WhatIsAI';
import ClayExplainer from '../components/ClayExplainer';
import AIFamilyTree from '../components/AIFamilyTree';
import GenerativeAI from '../components/GenerativeAI';
import PromptingAndRAG from '../components/PromptingAndRAG';
import ClosingAndDeeper from '../components/ClosingAndDeeper';
import AudioNarrationHub from '../components/AudioNarrationHub';
import { usePageTitle } from '../hooks/usePageTitle';

const sectionAnimation = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.08,
    },
  },
};

export default function HomePage() {
  usePageTitle('Learn AI, one concept at a time', 'A free, beginner-safe guide to artificial intelligence: pattern recognition, neural networks, LLMs, prompting, and RAG — without the jargon.');

  return (
    <div className="relative overflow-x-hidden bg-brand-cream text-brand-charcoal">
      <ScrollProgressIndicator />
      <AudioNarrationHub />

      <div className="relative z-10 flex flex-col">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <Hero />
        </motion.div>

        <LearningTracksSection />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <WhatIsAI />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <ClayExplainer />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <AIFamilyTree />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <GenerativeAI />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <PromptingAndRAG />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionAnimation}
        >
          <ClosingAndDeeper />
        </motion.div>
      </div>
    </div>
  );
}
