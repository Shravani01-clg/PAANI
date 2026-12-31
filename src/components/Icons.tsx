import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-drop" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8fbff" />
          <stop offset="0.55" stopColor="#61e4ff" />
          <stop offset="1" stopColor="#2f7dff" />
        </linearGradient>
      </defs>
      <path
        d="M16 2.5C11.6 9.3 7.5 14 7.5 19.4a8.5 8.5 0 0 0 17 0C24.5 14 20.4 9.3 16 2.5Z"
        fill="url(#logo-drop)"
      />
      <path d="M12 19.8c.2 2.4 1.8 4.1 4.1 4.6" fill="none" stroke="#ffffff" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRight(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDown(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </svg>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5.5 8.5h13l1 11.5h-15l1-11.5Z" />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    </svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function PlusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 12h14" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function DragIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M8 9H4V5M16 9h4V5M8 15H4v4M16 15h4v4M4 9c3-4 13-4 16 0M4 15c3 4 13 4 16 0" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3 5 6v5.5c0 4.3 2.8 7.7 7 9.5 4.2-1.8 7-5.2 7-9.5V6l-7-3Z" />
      <path d="m9 12 2.2 2.2L15.2 10" />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M12 3c.6 5.2 3.8 8.4 9 9-5.2.6-8.4 3.8-9 9-.6-5.2-3.8-8.4-9-9 5.2-.6 8.4-3.8 9-9Z" />
    </svg>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.6 5C5.8 6.6 3.5 9.8 3.5 14.2c0 2.8 1.8 4.8 4.3 4.8 2.3 0 4-1.6 4-3.9 0-2.2-1.5-3.7-3.6-3.7-.4 0-.8.1-1 .1.4-1.9 1.8-3.4 4-4.3L9.6 5Zm10 0c-3.8 1.6-6.1 4.8-6.1 9.2 0 2.8 1.8 4.8 4.3 4.8 2.3 0 4-1.6 4-3.9 0-2.2-1.5-3.7-3.6-3.7-.4 0-.8.1-1 .1.4-1.9 1.8-3.4 4-4.3L19.6 5Z" />
    </svg>
  );
}
