interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Custom geometric emblem for IMPERATTO CLIMATIZAÇÃO:
 * A clean faceted shield framing three directional airflow vanes,
 * expressing precision, protection, and clean climate control.
 */
export function BrandMark({variant = 'dark', compact = false}: BrandMarkProps) {
  const isLight = variant === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 30 : 34}
        height={compact ? 30 : 34}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={`imperatto-shield-${variant}`}
            x1="4"
            y1="2"
            x2="32"
            y2="34"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor={isLight ? '#38bdf8' : '#0284c7'} />
            <stop offset="100%" stopColor={isLight ? '#0284c7' : '#081426'} />
          </linearGradient>
        </defs>
        <path
          d="M18 3L31 8.2V17.4C31 24.8 25.5 30.8 18 33C10.5 30.8 5 24.8 5 17.4V8.2L18 3Z"
          fill={isLight ? '#0d1f3a' : '#081426'}
          stroke={`url(#imperatto-shield-${variant})`}
          strokeWidth="1.75"
        />
        <path
          d="M11 14.5H20.5C22.4 14.5 23.5 13.4 23.5 12C23.5 10.7 22.4 9.7 21.1 9.7"
          stroke="#38bdf8"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M10.5 18.5H23.2C24.7 18.5 25.6 17.7 25.6 16.6"
          stroke="#f8fafc"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <path
          d="M12.5 22.5H19.5C21.1 22.5 22.1 23.4 22.1 24.6C22.1 25.7 21.2 26.5 20.1 26.5"
          stroke="#94a3b8"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-extrabold tracking-[-0.03em] leading-none whitespace-nowrap ${
          compact ? 'text-[14.5px]' : 'text-[16px] sm:text-[17px]'
        } ${isLight ? 'text-white' : 'text-[#081426]'}`}
      >
        IMPERATTO
        <span
          className={`hidden sm:inline font-semibold tracking-[0.06em] text-[10px] ml-1.5 align-middle ${
            isLight ? 'text-sky-300' : 'text-sky-700'
          }`}
        >
          CLIMATIZAÇÃO
        </span>
      </span>
    </span>
  );
}
