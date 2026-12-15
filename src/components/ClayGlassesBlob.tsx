import { useState } from 'react';

type Mood = 'playful' | 'think' | 'celebrate' | 'chai';

const MOODS: Mood[] = ['playful', 'think', 'celebrate', 'chai'];

const MOOD_LABELS: Record<Mood, string> = {
  playful: 'Wave',
  think: 'Think',
  celebrate: '+50 XP',
  chai: 'Chai',
};

const MOOD_CONTENT: Record<Mood, { tag: string; eyes: 'happy' | 'think' | 'celebrate'; mouth: string; speech: string }> = {
  playful: {
    tag: 'MOOD: PLAYFUL',
    eyes: 'happy',
    mouth: 'M117 116 Q125 125 133 116',
    speech: '"Namaste! Main Clay hoon — chalo zero jargon ke saath AI seekhein!"',
  },
  think: {
    tag: 'MOOD: THINKING',
    eyes: 'think',
    mouth: 'M119 119 L131 119',
    speech: '"Hmm... socho neural network bilkul ek chai-filter ki tarah kaam karta hai!"',
  },
  celebrate: {
    tag: 'MOOD: LEVEL UP!',
    eyes: 'celebrate',
    mouth: 'M115 114 Q125 128 135 114',
    speech: '"Shabash! +50 XP mile — tumhara 12-day streak solid chal raha hai!"',
  },
  chai: {
    tag: 'MOOD: CHAI BREAK',
    eyes: 'happy',
    mouth: 'M118 117 Q125 122 132 117',
    speech: '"Ek cup adrak chai aur 5-minute AI lesson — best combo!"',
  },
};

interface ClayGlassesBlobProps {
  size?: number;
}

export default function ClayGlassesBlob({ size = 160 }: ClayGlassesBlobProps) {
  const [mood, setMood] = useState<Mood>('playful');
  const content = MOOD_CONTENT[mood];

  const cycleMood = () => {
    const index = MOODS.indexOf(mood);
    setMood(MOODS[(index + 1) % MOODS.length]);
  };

  return (
    <div className="flex flex-col items-center gap-2">
      {/* Header chips */}
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <span className="rounded border border-[#0B1020] bg-[#BEFFDD] px-1.5 py-0.5 font-mono text-[9px] text-[#003825]">$ clay-teacher</span>
        <span className="rounded border border-[#0B1020] bg-[#F3EEFF] px-1.5 py-0.5 font-mono text-[9px] text-[#2900A0]">// mint-blob</span>
        <span className="rounded-full border border-[#0B1020] bg-[#FFEDE7] px-1.5 py-0.5 font-mono text-[9px] text-[#5B1B00]">{content.tag}</span>
      </div>

      {/* Clay stage */}
      <div
        onClick={cycleMood}
        role="button"
        tabIndex={0}
        aria-label="Tap Clay to switch mood"
        className="clay-blob-float flex cursor-pointer select-none flex-col items-center justify-center gap-2 rounded-lg border-2 border-[#0B1020] bg-[#F7F5F0] p-3 clay-demo-dot-grid"
      >
        <svg width={size} height={size} viewBox="0 0 260 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Mint green Clay blob mascot wearing round glasses with glowing sparkles">
          {/* Soft Ground Shadow */}
          <ellipse cx="122" cy="222" rx="74" ry="12" fill="#0B1020" opacity="0.14" />

          {/* Glowing Electric Mint Sparkles */}
          <g className="spark-twinkle" aria-hidden="true">
            <path d="M214 96 L218 108 L230 112 L218 116 L214 128 L210 116 L198 112 L210 108 Z" fill="#2EE6A6" stroke="#0B1020" strokeWidth="2" strokeLinejoin="round" />
            <circle cx="198" cy="86" r="3.5" fill="#2EE6A6" />
            <circle cx="232" cy="92" r="2.8" fill="#2EE6A6" />
            <circle cx="228" cy="134" r="3.2" fill="#2EE6A6" />
          </g>

          {/* Left Resting Arm */}
          <path d="M58 148 C36 164, 34 182, 46 188 C58 194, 70 180, 74 166 Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="4" strokeLinejoin="round" />

          {/* Right Waving Arm */}
          <g className="arm-wave" aria-hidden="true">
            <path d="M174 148 C196 146, 214 126, 206 112 C198 100, 182 114, 174 128 Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="4" strokeLinejoin="round" />
          </g>

          {/* Main Soft Orange Clay Blob Body */}
          <path d="M56 144 C56 84, 82 54, 122 54 C162 54, 186 84, 186 144 C186 196, 168 216, 122 216 C76 216, 56 196, 56 144 Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="4.5" />

          {/* Subtle Clay Highlight & Speckle */}
          <path d="M98 68 C114 60, 138 62, 152 70" stroke="#FFEDE7" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
          <circle cx="84" cy="168" r="3" fill="#D95B26" opacity="0.6" />
          <circle cx="158" cy="174" r="3.5" fill="#D95B26" opacity="0.6" />

          {/* Cute Sitting Stubby Feet */}
          <ellipse cx="96" cy="204" rx="18" ry="13" fill="#FF7A45" stroke="#0B1020" strokeWidth="4" />
          <ellipse cx="156" cy="202" rx="17" ry="13" fill="#FF7A45" stroke="#0B1020" strokeWidth="4" />

          {/* Round Glasses Frame */}
          <line x1="64" y1="104" x2="80" y2="100" stroke="#0B1020" strokeWidth="4" strokeLinecap="round" />
          <path d="M118 100 Q125 96 132 100" stroke="#0B1020" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="99" cy="102" r="21" fill="#F7F5F0" fillOpacity="0.35" stroke="#0B1020" strokeWidth="4" />
          <circle cx="152" cy="102" r="21" fill="#F7F5F0" fillOpacity="0.35" stroke="#0B1020" strokeWidth="4" />

          {/* Eyes per mood */}
          {content.eyes === 'happy' ? (
            <g>
              <circle cx="101" cy="103" r="10.5" fill="#0B1020" />
              <circle cx="97" cy="99" r="3.8" fill="#FFFFFF" />
              <circle cx="104" cy="107" r="1.8" fill="#2EE6A6" />
              <circle cx="150" cy="103" r="10.5" fill="#0B1020" />
              <circle cx="146" cy="99" r="3.8" fill="#FFFFFF" />
              <circle cx="153" cy="107" r="1.8" fill="#2EE6A6" />
            </g>
          ) : content.eyes === 'think' ? (
            <g>
              <circle cx="101" cy="103" r="10.5" fill="#0B1020" />
              <circle cx="103" cy="98" r="3.8" fill="#FFFFFF" />
              <path d="M140 103 Q150 94 160 103" stroke="#0B1020" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            <g>
              <path d="M90 106 Q101 92 112 106" stroke="#0B1020" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M139 106 Q150 92 161 106" stroke="#0B1020" strokeWidth="4" strokeLinecap="round" fill="none" />
            </g>
          )}

          {/* Mouth */}
          <path d={content.mouth} stroke="#0B1020" strokeWidth="3.8" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      {/* Speech Bubble */}
      <div className="w-full rounded-md border-2 border-[#0B1020] bg-[#BEFFDD] px-3 py-1.5 text-center">
        <p className="text-[10px] font-semibold text-[#003825]">{content.speech}</p>
      </div>

      {/* Mood Switcher */}
      <div className="grid grid-cols-4 gap-1">
        {MOODS.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMood(m)}
            className={`rounded-md border-2 border-[#0B1020] px-1 py-0.5 text-[9px] font-bold shadow-[2px_2px_0_#0B1020] ${mood === m ? 'bg-[#FF7A45] text-[#0B1020]' : 'bg-white text-[#0B1020]'}`}
          >
            {MOOD_LABELS[m]}
          </button>
        ))}
      </div>
    </div>
  );
}
