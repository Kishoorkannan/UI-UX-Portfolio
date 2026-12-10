import type { SkillIconType } from '../data/portfolioData';

export function SkillIcon({ type }: { type: SkillIconType }) {
  if (type === 'figma') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8.5 2h3.5v6.667H8.5A3.333 3.333 0 1 1 8.5 2Z"
          fill="#F24E1E"
        />
        <path
          d="M12 2h3.5a3.333 3.333 0 1 1 0 6.667H12V2Z"
          fill="#FF7262"
        />
        <path
          d="M15.5 12a3.333 3.333 0 1 1-3.5-3.333A3.333 3.333 0 0 1 15.5 12Z"
          fill="#1ABCFE"
        />
        <path
          d="M8.5 15.333H12v3.334A3.333 3.333 0 1 1 8.5 15.333Z"
          fill="#0ACF83"
        />
        <path
          d="M8.5 8.667H12v6.666H8.5a3.333 3.333 0 1 1 0-6.666Z"
          fill="#A259FF"
        />
      </svg>
    );
  }

  if (type === 'xd') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#470137" />
        <path
          d="M6.4 7.7h1.76l1.46 2.97L11.1 7.7h1.68l-2.2 4.18 2.34 4.42h-1.8l-1.56-3.16-1.56 3.16H6.27l2.33-4.38L6.4 7.7Z"
          fill="#FF61F6"
        />
        <path
          d="M17.28 7.3v9h-1.44l-.1-.76a2.35 2.35 0 0 1-1.76.88c-1.44 0-2.42-1.15-2.42-2.92 0-1.8 1.03-2.96 2.52-2.96.67 0 1.24.24 1.62.66V7.3h1.58Zm-1.58 5.2a1.48 1.48 0 0 0-1.26-.67c-.8 0-1.28.66-1.28 1.66 0 1.03.48 1.64 1.28 1.64.54 0 .99-.27 1.26-.7V12.5Z"
          fill="#FF61F6"
        />
      </svg>
    );
  }

  if (type === 'html') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3Z" fill="#E34F26" />
        <path d="M12 3.5v17.44l5.96-1.68L19.34 3.5H12Z" fill="#EF652A" />
        <path
          d="M12 9.48H8.62l-.23-2.55H12V4.44H5.68l.67 7.53H12V9.48Zm0 6.53-.01.01-2.76-.75-.18-2.01H6.54l.35 3.92 5.1 1.42h.01v-2.59Z"
          fill="#EBEBEB"
        />
        <path
          d="M12 9.48v2.49h3.07l-.29 3.24-2.78.75v2.6l5.11-1.42.04-.42.59-6.56.06-.68H12Zm0-5.04v2.49h6.1l.05-.57.11-1.28.06-.64H12Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (type === 'css') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path d="M3 2l1.64 18.42L12 22.5l7.36-2.08L21 2H3Z" fill="#1572B6" />
        <path d="M12 3.5v17.44l5.96-1.68L19.34 3.5H12Z" fill="#33A9DC" />
        <path
          d="M12 9.48H6.5l.2 2.26H12V9.48Zm0-5.04H5.68l.2 2.26H12V4.44Zm0 11.57-.01.01-2.5-.68-.16-1.8H7.06l.31 3.54 4.62 1.28h.01v-2.35Z"
          fill="#EBEBEB"
        />
        <path
          d="M12 9.48v2.26h2.85l-.27 3.01-2.58.7v2.35l4.74-1.31.04-.39.54-6.06.06-.56H12Zm0-5.04v2.26h5.78l.05-.52.11-1.18.06-.56H12Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  if (type === 'js') {
    return (
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1.5" y="1.5" width="21" height="21" rx="4.5" fill="#F7DF1E" />
        <path
          d="M12.95 16.92c.36.6.76 1.04 1.65 1.04.76 0 1.24-.38 1.24-.9 0-.63-.5-.85-1.34-1.22l-.46-.2c-1.33-.57-2.21-1.28-2.21-2.78 0-1.39 1.06-2.44 2.71-2.44 1.18 0 2.02.41 2.63 1.48l-1.44.92c-.32-.57-.66-.79-1.19-.79-.54 0-.89.34-.89.79 0 .56.35.78 1.15 1.13l.46.2c1.56.67 2.44 1.35 2.44 2.89 0 1.66-1.3 2.57-3.05 2.57-1.71 0-2.82-.81-3.36-1.88l1.64-.81Zm-6.06.15c.27.48.52.89 1.12.89.57 0 .93-.22.93-1.09v-5.9h1.74v5.93c0 1.8-1.05 2.62-2.59 2.62-1.39 0-2.19-.72-2.6-1.59l1.4-.86Z"
          fill="#1A1A1A"
        />
      </svg>
    );
  }

  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="2.05" fill="#149ECA" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        stroke="#149ECA"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(60 12 12)"
        stroke="#149ECA"
        strokeWidth="1.5"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4.2"
        transform="rotate(120 12 12)"
        stroke="#149ECA"
        strokeWidth="1.5"
      />
    </svg>
  );
}
