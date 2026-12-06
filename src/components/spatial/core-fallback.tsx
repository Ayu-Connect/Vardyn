import { useId } from "react";

/** Original vector projection of the same interlocked frame concept as the 3D Core. */
export function CoreFallback() {
  const id = useId().replaceAll(":", "");
  return (
    <svg
      className="core-fallback"
      viewBox="0 0 620 570"
      role="img"
      aria-label="Vardyn Core: interlocking architectural frames representing connected business systems"
    >
      <defs>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e3e6ed" />
          <stop offset=".22" stopColor="#697383" />
          <stop offset=".48" stopColor="#252c39" />
          <stop offset=".75" stopColor="#a0a8b6" />
          <stop offset="1" stopColor="#39414e" />
        </linearGradient>
        <linearGradient id={`${id}-edge`}>
          <stop stopColor="#2a344c" />
          <stop offset="1" stopColor="#7795ff" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#29303c" strokeWidth="1">
        <ellipse cx="310" cy="465" rx="224" ry="48" />
        <path d="M30 465h560M310 417v96" />
      </g>
      <g
        fill={`url(#${id}-metal)`}
        stroke="#9ca6bb"
        strokeWidth=".7"
        strokeLinejoin="round"
      >
        <path
          fillRule="evenodd"
          d="M310 67 492 173 492 383 310 490 128 383 128 173ZM310 116 170 198 170 358 310 441 450 358 450 198Z"
        />
        <path
          fillRule="evenodd"
          d="M214 93 430 217 430 400 365 438 149 314 149 131ZM214 143 191 157 191 290 365 389 388 376 388 242Z"
        />
        <path
          fillRule="evenodd"
          d="M127 226 310 119 493 226 493 302 310 409 127 302ZM169 251 169 278 310 360 451 278 451 251 310 169Z"
        />
      </g>
      <g fill="none" stroke={`url(#${id}-edge)`} strokeWidth="3">
        <path d="m310 67 182 106v69M128 383l182 107 80-47M149 131l65-38 56 32" />
      </g>
      <g fill="#7795ff">
        <rect x="487" y="169" width="10" height="10" />
        <rect x="123" y="378" width="10" height="10" />
        <rect x="305" y="63" width="10" height="10" />
      </g>
    </svg>
  );
}
