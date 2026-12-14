import { motion } from 'motion/react';

interface ClayStudyMascotProps {
  size?: number;
  className?: string;
  isSpeaking?: boolean;
}

export default function ClayStudyMascot({ size = 160, className = '', isSpeaking = false }: ClayStudyMascotProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      role="img"
      aria-label="Clay holding a little learning notebook"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      animate={{ y: isSpeaking ? [0, -1.2, 0] : 0 }}
      transition={{ duration: 0.7, repeat: isSpeaking ? Infinity : 0 }}
    >
      <defs>
        <linearGradient id="study-clay-body" x1="20" y1="24" x2="76" y2="86" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFA16E" />
          <stop offset="0.55" stopColor="#F2764D" />
          <stop offset="1" stopColor="#C94F35" />
        </linearGradient>
        <linearGradient id="study-clay-face" x1="32" y1="28" x2="69" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFB184" />
          <stop offset="1" stopColor="#E96B49" />
        </linearGradient>
        <pattern id="study-paper-dots" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.35" fill="#D8D2C7" />
        </pattern>
      </defs>

      <rect width="100" height="100" rx="8" fill="#F7F5F0" />
      <rect width="100" height="100" rx="8" fill="url(#study-paper-dots)" opacity="0.72" />
      <ellipse cx="51" cy="90" rx="29" ry="4" fill="#A95A40" fillOpacity="0.13" />

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M28 52C20 54 16 61 17 68C18 74 23 78 31 79" stroke="#C75136" strokeWidth="12" />
        <path d="M28 50C21 52 18 59 19 66C20 71 24 74 31 75" stroke="url(#study-clay-body)" strokeWidth="9" />
        <path d="M72 52C80 54 84 61 83 68C82 74 77 78 69 79" stroke="#C75136" strokeWidth="12" />
        <path d="M72 50C79 52 82 59 81 66C80 71 76 74 69 75" stroke="url(#study-clay-body)" strokeWidth="9" />
      </g>

      <path d="M35 76H47V87C47 90 44 92 40 92C36 92 34 90 34 87L35 76Z" fill="#C94F35" />
      <path d="M53 76H65L66 87C66 90 63 92 59 92C55 92 52 90 52 87L53 76Z" fill="#C94F35" />
      <path d="M37 76H46V86C46 88 44 89 41 89C38 89 36 88 36 86L37 76Z" fill="url(#study-clay-body)" />
      <path d="M54 76H63L64 86C64 88 62 89 59 89C56 89 54 88 54 86V76Z" fill="url(#study-clay-body)" />

      <path d="M28 40C28 33 33 29 40 29H60C67 29 72 33 72 40V75C72 81 67 85 61 85H39C33 85 28 81 28 75V40Z" fill="url(#study-clay-body)" />
      <path d="M31 42C31 36 35 33 41 33H59C65 33 69 36 69 42V72C69 77 65 80 60 80H40C35 80 31 77 31 72V42Z" fill="#EE7951" fillOpacity="0.56" />

      <path d="M26 38C23 38 22 41 22 45V50C22 53 24 55 27 54L30 51V40L26 38Z" fill="#E96A49" />
      <path d="M74 38C77 38 78 41 78 45V50C78 53 76 55 73 54L70 51V40L74 38Z" fill="#D95B3D" />

      <path d="M48 28L50 22L52 28" stroke="#9E503C" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="51" cy="20" r="2.4" fill="#39D9B0" />
      <circle cx="54" cy="17" r="1.1" fill="#7CDCC8" />
      <circle cx="48" cy="16" r="0.9" fill="#A6DDE8" />

      <rect x="30" y="25" width="40" height="34" rx="13" fill="#C95136" />
      <rect x="32" y="27" width="36" height="30" rx="11" fill="url(#study-clay-face)" />
      <rect x="35" y="30" width="30" height="23" rx="8" fill="#7F3E35" />
      <rect x="37" y="31" width="26" height="19" rx="7" fill="#F7D8BF" />
      <motion.g
        animate={{ scaleY: isSpeaking ? [1, 0.06, 1, 1] : 1 }}
        transition={{ duration: 0.32, repeat: isSpeaking ? Infinity : 0, repeatDelay: 1.65 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      >
        <ellipse cx="44" cy="40" rx="4.3" ry="5.1" fill="#34303B" />
        <ellipse cx="56" cy="40" rx="4.3" ry="5.1" fill="#34303B" />
        <ellipse cx="44" cy="40" rx="2.2" ry="3.4" fill="#151724" />
        <ellipse cx="56" cy="40" rx="2.2" ry="3.4" fill="#151724" />
        <circle cx="42.5" cy="38.4" r="1.25" fill="white" />
        <circle cx="54.5" cy="38.4" r="1.25" fill="white" />
      </motion.g>
      <motion.path
        d="M46 47C47.7 49.5 52.3 49.5 54 47"
        stroke="#592D2B"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={{ scaleY: isSpeaking ? [1, 1.7, 1] : 1 }}
        transition={{ duration: 0.24, repeat: isSpeaking ? Infinity : 0, repeatDelay: 0.16 }}
        style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      />

      <rect x="39" y="58" width="22" height="19" rx="2" fill="#E9D9B8" stroke="#8A6249" strokeWidth="1" />
      <path d="M42 64H57M42 68H57M42 72H54" stroke="#B59A77" strokeWidth="0.8" strokeLinecap="round" />
      <g fill="none" stroke="#514443" strokeWidth="1.1" strokeLinecap="round">
        <path d="M41 59V56.5C41 54 43 54 43 56.5V59" />
        <path d="M45 59V56.5C45 54 47 54 47 56.5V59" />
        <path d="M49 59V56.5C49 54 51 54 51 56.5V59" />
        <path d="M53 59V56.5C53 54 55 54 55 56.5V59" />
        <path d="M57 59V56.5C57 54 59 54 59 56.5V59" />
      </g>
      <path d="M34 65C35 61 39 61 42 64L45 68C47 71 45 74 42 75C39 76 35 73 33 70C32 68 32 66 34 65Z" fill="#C95136" />
      <path d="M66 65C65 61 61 61 58 64L55 68C53 71 55 74 58 75C61 76 65 73 67 70C68 68 68 66 66 65Z" fill="#C95136" />
      <path d="M35 65C36 63 39 63 41 65L44 69C45 71 43 73 41 73C38 73 35 71 34 69C33 67 34 66 35 65Z" fill="#F78A5E" />
      <path d="M65 65C64 63 61 63 59 65L56 69C55 71 57 73 59 73C62 73 65 71 66 69C67 67 66 66 65 65Z" fill="#E87650" />

      <path d="M17 55L18 52M17 55L20 56" stroke="#F0784F" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M82 43L84 41M82 43L85 44" stroke="#E86B4B" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M77 81L78 78M77 81L80 82" stroke="#36CFA5" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="73" r="1.1" fill="#F07A4D" />
      <circle cx="86" cy="76" r="1.2" fill="#A94731" />
    </motion.svg>
  );
}
