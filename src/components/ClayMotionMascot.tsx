export type ClayMascotAnimation = 'idle' | 'xp' | 'thinking' | 'teaching' | 'oops' | 'chai';

interface ClayMotionMascotProps {
  animation?: ClayMascotAnimation;
  size?: number;
  className?: string;
  label?: string;
}

const ANIMATION_LABELS: Record<ClayMascotAnimation, string> = {
  idle: 'Clay floating and blinking',
  xp: 'Clay celebrating a win',
  thinking: 'Clay thinking',
  teaching: 'Clay teaching and waving',
  oops: 'Clay encouraging another try',
  chai: 'Clay taking a chai break',
};

export default function ClayMotionMascot({
  animation = 'idle',
  size = 144,
  className = '',
  label,
}: ClayMotionMascotProps) {
  const bodyAnimation = animation === 'idle'
    ? 'clay-anim-idle'
    : animation === 'xp'
      ? 'clay-anim-jump'
      : animation === 'thinking'
        ? 'clay-anim-think'
        : animation === 'oops'
          ? 'clay-anim-oops'
          : '';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      role="img"
      aria-label={label ?? ANIMATION_LABELS[animation]}
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {animation === 'xp' ? (
        <g className="clay-anim-spark" aria-hidden="true">
          <path d="M26 30L29 37L36 40L29 43L26 50L23 43L16 40L23 37Z" fill="#F2764D" stroke="#0B1020" strokeWidth="1.8" />
          <path d="M132 28L135 35L142 38L135 41L132 48L129 41L122 38L129 35Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="1.8" />
        </g>
      ) : null}

      {animation === 'thinking' ? (
        <g className="clay-anim-orbit" aria-hidden="true">
          <circle cx="80" cy="15" r="5" fill="#FFB184" stroke="#0B1020" strokeWidth="2" />
          <circle cx="137" cy="54" r="4" fill="#6C5CE7" stroke="#0B1020" strokeWidth="2" />
        </g>
      ) : null}

      {animation === 'teaching' ? (
        <g className="clay-anim-wave" aria-hidden="true">
          <path d="M119 96C133 94 146 80 140 70C134 62 124 72 118 84Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="3" />
        </g>
      ) : null}

      {animation === 'chai' ? (
        <g fill="none" strokeLinecap="round" aria-hidden="true">
          <path d="M126 93Q131 85 127 77" stroke="#F2764D" strokeWidth="2.5" className="clay-anim-steam" />
          <path d="M137 95Q142 87 138 79" stroke="#FF7A45" strokeWidth="2.5" className="clay-anim-steam" />
        </g>
      ) : null}

      <g className={bodyAnimation}>
        <path d="M36 96C36 52 54 32 80 32C106 32 124 52 124 96C124 128 112 140 80 140C48 140 36 128 36 96Z" fill="#FF7A45" stroke="#0B1020" strokeWidth="3.5" />
        <path d="M47 48C54 39 66 34 80 34C94 34 106 39 113 48" stroke="#FFB184" strokeWidth="3" strokeLinecap="round" opacity="0.75" />

        <circle cx="66" cy="68" r="14" stroke="#0B1020" strokeWidth="3" />
        <circle cx="98" cy="68" r="14" stroke="#0B1020" strokeWidth="3" />
        <line x1="80" y1="68" x2="84" y2="68" stroke="#0B1020" strokeWidth="3" />

        {animation === 'thinking' ? (
          <g>
            <circle cx="66" cy="68" r="6" fill="#0B1020" />
            <circle cx="68" cy="65" r="2" fill="#FFFFFF" />
            <path d="M90 68Q98 61 106 68" stroke="#0B1020" strokeWidth="3" strokeLinecap="round" />
            <path d="M76 83H88" stroke="#0B1020" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ) : animation === 'oops' ? (
          <g stroke="#0B1020" strokeWidth="3" strokeLinecap="round">
            <path d="M60 62L72 74M72 62L60 74M92 62L104 74M104 62L92 74" />
            <path d="M74 85Q82 77 90 85" strokeWidth="2.5" />
          </g>
        ) : animation === 'chai' ? (
          <g stroke="#0B1020" strokeWidth="3" strokeLinecap="round">
            <path d="M56 68Q66 76 76 68M86 68Q96 76 106 68" />
            <path d="M74 83Q82 89 88 83" strokeWidth="2.5" />
          </g>
        ) : (
          <g className={animation === 'idle' ? 'clay-anim-blink' : ''}>
            <circle cx="66" cy="68" r="6.5" fill="#0B1020" />
            <circle cx="64" cy="65" r="2.2" fill="#FFFFFF" />
            <circle cx="98" cy="68" r="6.5" fill="#0B1020" />
            <circle cx="96" cy="65" r="2.2" fill="#FFFFFF" />
          </g>
        )}

        {animation === 'teaching' ? (
          <ellipse cx="80" cy="83" rx="6" ry="4.5" fill="#0B1020" className="clay-anim-talk" />
        ) : animation === 'oops' ? null : animation === 'thinking' ? null : animation === 'chai' ? null : (
          <path d="M75 82Q80 88 85 82" stroke="#0B1020" strokeWidth="2.5" strokeLinecap="round" />
        )}
      </g>

      {animation === 'chai' ? (
        <g aria-hidden="true">
          <rect x="118" y="106" width="24" height="22" rx="5" fill="#FFFFFF" stroke="#0B1020" strokeWidth="2.5" />
          <rect x="120" y="108" width="20" height="6" rx="2" fill="#FFB547" />
        </g>
      ) : null}
    </svg>
  );
}
