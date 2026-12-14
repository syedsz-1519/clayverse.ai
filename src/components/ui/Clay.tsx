import type { ReactNode } from 'react';

export function ClayCard({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-lg border-2 border-[#0B1020] bg-white shadow-[4px_4px_0_#0B1020] ${className}`}>
      {children}
    </div>
  );
}

export function ClayButton({
  children,
  className = '',
  type = 'button',
  onClick,
  disabled,
}: {
  children: ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-md border-2 border-[#0B1020] px-4 py-2.5 text-sm font-bold shadow-[3px_3px_0_#0B1020] transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0B1020] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function ClayChip({
  children,
  tone = 'orange',
  className = '',
}: {
  children: ReactNode;
  tone?: 'orange' | 'violet' | 'mint' | 'paper' | 'ink';
  className?: string;
}) {
  const tones = {
    orange: 'border-[#0B1020] bg-[#FFEDE7] text-[#5B1B00]',
    violet: 'border-[#0B1020] bg-[#F3EEFF] text-[#2900A0]',
    mint: 'border-[#0B1020] bg-[#BEFFDD] text-[#003825]',
    paper: 'border-[#0B1020] bg-[#F7F5F0] text-[#414658]',
    ink: 'border-[#0B1020] bg-[#0B1020] text-white',
  };

  return (
    <span className={`inline-flex items-center rounded-sm border px-2 py-1 font-mono text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}
