import { Bot } from 'lucide-react';

export default function ClayAvatar({
  size = 48,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-[#0B1020] bg-[#FF7A45] text-[#0B1020] shadow-[3px_3px_0_#0B1020] ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Bot style={{ width: size * 0.48, height: size * 0.48 }} strokeWidth={2.4} />
    </span>
  );
}
