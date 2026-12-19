interface AnwLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function AnwLogo({ size = 'md' }: AnwLogoProps) {
  const dimensions =
    size === 'sm'
      ? 'w-11 h-7'
      : size === 'lg'
      ? 'w-16 h-10'
      : 'w-13 h-8';

  return (
    <svg
      viewBox="0 0 88 52"
      className={`${dimensions} shrink-0 select-none`}
      role="img"
      aria-label="A&W logo"
    >
      {/* Classic Heritage Brown Outer Oval */}
      <ellipse cx="44" cy="26" rx="42" ry="24" fill="#4E2A14" />
      {/* Crisp White Inner Ring */}
      <ellipse cx="44" cy="26" rx="38.5" ry="20.8" fill="#FFFFFF" />
      {/* Signature A&W Warm Orange Core */}
      <ellipse cx="44" cy="26" rx="35.5" ry="18" fill="#F26522" />
      {/* Bold Friendly A&W Wordmark */}
      <text
        x="44"
        y="32.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Nunito, system-ui, sans-serif"
        fontWeight="900"
        fontSize="21.5"
        letterSpacing="-0.6"
      >
        A&amp;W
      </text>
    </svg>
  );
}
