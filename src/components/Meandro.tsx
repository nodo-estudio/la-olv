import { useId } from "react";

/**
 * Guarda griega dorada, como el borde del logo de la banda.
 */
export function Meandro({ className = "" }: { className?: string }) {
  const id = useId();
  return (
    <div aria-hidden="true" className={`bg-negro py-2 ${className}`}>
      <svg className="block w-full" height="32">
        <defs>
          <linearGradient id={`${id}-oro`} x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#a8833a" />
            <stop offset="0.45" stopColor="#ecd48a" />
            <stop offset="1" stopColor="#b8913f" />
          </linearGradient>
          <pattern id={id} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M0 2H32M0 30H32M4 30V7H25V24H11V14H19V19"
              fill="none"
              stroke={`url(#${id}-oro)`}
              strokeWidth="2.5"
              strokeLinecap="square"
            />
          </pattern>
        </defs>
        <rect width="100%" height="32" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
