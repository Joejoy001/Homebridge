interface BrandLogoProps {
  tone?: 'light' | 'dark';
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const frameSizes = {
  sm: 'h-9 w-9',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

const wordmarkSizes = {
  sm: 'text-sm tracking-[0.22em]',
  md: 'text-[0.95rem] tracking-[0.24em]',
  lg: 'text-lg tracking-[0.28em]',
};

export function BrandLogo({ tone = 'dark', showWordmark = true, size = 'md' }: BrandLogoProps) {
  const frameStroke = tone === 'light' ? 'rgb(var(--accent-light))' : 'rgb(var(--accent))';
  const monogramFill = tone === 'light' ? 'rgb(var(--bone))' : 'rgb(var(--ink))';
  const textColor = tone === 'light' ? 'text-bone' : 'text-ink';

  return (
    <span className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${frameSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1.25"
          y="1.25"
          width="37.5"
          height="37.5"
          stroke={frameStroke}
          strokeWidth="1.15"
        />
        <text
          x="20"
          y="25.5"
          textAnchor="middle"
          fill={monogramFill}
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontSize="16.5"
          fontWeight="500"
          letterSpacing="1.2"
        >
          HB
        </text>
      </svg>
      {showWordmark && (
        <span
          className={`font-sans font-medium uppercase leading-none transition-colors duration-200 ${wordmarkSizes[size]} ${textColor}`}
        >
          HOME BRIDGE
        </span>
      )}
    </span>
  );
}
