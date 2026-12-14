import type { ReactNode } from 'react';
import { motion } from 'motion/react';

interface EyebrowConfig {
  icon?: ReactNode;
  label: string;
}

interface SectionShellProps {
  id: string;
  eyebrow?: EyebrowConfig | string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  tone?: 'white' | 'mist' | 'sand' | 'dark';
  align?: 'center' | 'left';
}

const toneStyles = {
  white: 'bg-white text-slate-900',
  mist: 'bg-slate-50/80 text-slate-900',
  sand: 'bg-[#F9F7F3] text-slate-900',
  dark: 'bg-[#0B1120] text-white',
} as const;

/**
 * A shared layout primitive that gives every educational section the same
 * rhythm, spacing, and reveal motion. Sections can focus on their own content
 * while the shell keeps the page visually consistent.
 */
export default function SectionShell({
  id,
  eyebrow,
  title,
  description,
  actions,
  children,
  className = '',
  containerClassName = 'max-w-6xl',
  tone = 'white',
  align = 'left',
}: SectionShellProps) {
  const eyebrowConfig = typeof eyebrow === 'string' ? { label: eyebrow } : eyebrow;

  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-24 ${toneStyles[tone]} ${className}`}>
      <div className={`relative mx-auto px-5 sm:px-6 lg:px-8 ${containerClassName}`}>
        {(eyebrowConfig || title || description || actions) && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className={`mb-12 flex flex-col gap-5 ${align === 'center' ? 'items-center text-center' : 'items-start text-left'}`}
          >
            {eyebrowConfig && (
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                  tone === 'dark'
                    ? 'border-white/15 bg-white/10 text-orange-200'
                    : 'border-orange-200/70 bg-orange-50 text-orange-700'
                }`}
              >
                {eyebrowConfig.icon}
                {eyebrowConfig.label}
              </span>
            )}

            <h2
              className={`max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
                tone === 'dark' ? 'text-white' : 'text-slate-950'
              }`}
            >
              {title}
            </h2>

            {description && (
              <p
                className={`max-w-2xl text-base leading-7 sm:text-lg ${
                  tone === 'dark' ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {description}
              </p>
            )}

            {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
          </motion.div>
        )}

        {children}
      </div>
    </section>
  );
}
