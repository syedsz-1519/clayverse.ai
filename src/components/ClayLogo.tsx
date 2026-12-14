interface ClayLogoProps {
  className?: string;
  size?: number;
  showText?: boolean;
}

const NETWORK_EDGES = [
  [8, 56, 20, 45], [8, 56, 20, 68], [20, 45, 31, 54], [20, 68, 32, 63],
  [20, 45, 20, 68], [31, 54, 41, 69], [32, 63, 41, 69], [41, 69, 50, 78],
  [59, 69, 50, 78], [59, 69, 68, 63], [68, 63, 81, 69], [68, 63, 80, 51],
  [80, 51, 91, 56], [80, 51, 77, 40], [77, 40, 88, 34], [77, 40, 69, 51],
  [31, 54, 41, 69], [69, 51, 59, 69], [41, 69, 59, 69], [20, 68, 13, 82],
  [13, 82, 30, 86], [30, 86, 50, 78], [50, 78, 70, 87], [70, 87, 87, 77],
] as const;

const NETWORK_NODES = [
  [8, 56, 'mint'], [20, 45, 'mint'], [20, 68, 'violet'], [31, 54, 'violet'],
  [32, 63, 'mint'], [41, 69, 'mint'], [50, 78, 'mint'], [59, 69, 'violet'],
  [68, 63, 'mint'], [80, 51, 'mint'], [81, 69, 'violet'], [77, 40, 'mint'],
  [88, 34, 'violet'], [91, 56, 'mint'], [13, 82, 'violet'], [30, 86, 'mint'],
  [70, 87, 'mint'], [87, 77, 'violet'], [69, 51, 'violet'],
] as const;

export default function ClayLogo({ className = '', size = 48, showText = false }: ClayLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="drop-shadow-[0_4px_8px_rgba(108,92,231,0.12)] transition-transform duration-300 hover:scale-105"
      >
        <g stroke="#17172A" strokeWidth="1.7" strokeLinecap="round" opacity="0.92">
          {NETWORK_EDGES.map(([x1, y1, x2, y2], index) => (
            <line key={`edge-${index}`} x1={x1} y1={y1} x2={x2} y2={y2} />
          ))}
        </g>

        <g stroke="#17172A" strokeWidth="1.4">
          {NETWORK_NODES.map(([cx, cy, color], index) => (
            <circle
              key={`node-${index}`}
              cx={cx}
              cy={cy}
              r={index % 4 === 0 ? 3.2 : 2.8}
              fill={color === 'mint' ? '#2EE6A6' : '#7465E8'}
            />
          ))}
        </g>

        <path
          d="M34 59C29 64 25 62 25 57C25 53 28 50 31 48L31 36C31 23 39 15 50 15C61 15 69 23 69 36V47C74 49 78 53 76 58C74 63 69 64 64 60C60 64 56 66 50 66C43 66 38 64 34 59Z"
          fill="#FF8955"
          stroke="#17172A"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M31 43C27 44 24 42 23 39M69 43C73 44 76 42 77 39"
          stroke="#17172A"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path d="M37 34C39 31 43 31 45 34" stroke="#A64B36" strokeWidth="2" strokeLinecap="round" />
        <path d="M55 34C57 31 61 31 63 34" stroke="#A64B36" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="41" cy="39" rx="4.2" ry="5.1" fill="#17172A" />
        <ellipse cx="59" cy="39" rx="4.2" ry="5.1" fill="#17172A" />
        <circle cx="39.5" cy="37.2" r="1.35" fill="white" />
        <circle cx="57.5" cy="37.2" r="1.35" fill="white" />
        <path d="M43 49C45 53 55 53 57 49" stroke="#8E3E2C" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="33" cy="46" r="2.6" fill="#F56E5F" fillOpacity="0.65" />
        <circle cx="67" cy="46" r="2.6" fill="#F56E5F" fillOpacity="0.65" />
      </svg>

      {showText && (
        <span className="font-display text-base font-extrabold text-brand-charcoal tracking-tight flex items-center">
          CLAY<span className="font-light italic text-brand-slate ms-1.5">the explainer</span>
        </span>
      )}
    </div>
  );
}
