import { useId } from 'react';

interface RootyAiMarkProps {
  className?: string;
}

/**
 * Refined warm 4-point spark glyph inspired by Apple Intelligence,
 * tuned to A&W's warm orange & golden amber palette.
 */
export function RootyAiMark({ className = 'w-4 h-4' }: RootyAiMarkProps) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F26522" />
          <stop offset="55%" stopColor="#F5A623" />
          <stop offset="100%" stopColor="#FF8E53" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.2C13.1 7.6 16.4 10.9 21.8 12C16.4 13.1 13.1 16.4 12 21.8C10.9 16.4 7.6 13.1 2.2 12C7.6 10.9 10.9 7.6 12 2.2Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M18.6 3.2C18.9 4.5 19.7 5.3 21 5.6C19.7 5.9 18.9 6.7 18.6 8C18.3 6.7 17.5 5.9 16.2 5.6C17.5 5.3 18.3 4.5 18.6 3.2Z"
        fill="#F5A623"
      />
    </svg>
  );
}
