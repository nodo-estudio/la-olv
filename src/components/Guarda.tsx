import { useId } from "react";

type Props = {
  className?: string;
  fondo?: string;
  rombo?: string;
  centro?: string;
  linea?: string;
};

/**
 * Guarda inspirada en los rombos escalonados de los ponchos
 * y fajas tejidas del NOA y de la guarda pampa.
 */
export function Guarda({
  className = "",
  fondo = "var(--color-remolacha)",
  rombo = "var(--color-crema)",
  centro = "var(--color-algarrobo)",
  linea = "var(--color-noche)",
}: Props) {
  const id = useId();
  return (
    <svg
      aria-hidden="true"
      className={`block w-full ${className}`}
      height="40"
      preserveAspectRatio="none"
    >
      <defs>
        <pattern id={id} width="48" height="40" patternUnits="userSpaceOnUse">
          <rect width="48" height="40" fill={fondo} />
          <rect y="0" width="48" height="3" fill={linea} />
          <rect y="37" width="48" height="3" fill={linea} />
          {/* rombo escalonado */}
          <path
            d="M24 6h4v4h4v4h4v4h4v4h-4v4h-4v4h-4v4h-8v-4h-4v-4h-4v-4H8v-4h4v-4h4v-4h4V6z"
            fill={rombo}
          />
          <path
            d="M22 14h4v4h4v4h-4v4h-4v-4h-4v-4h4v-4z"
            fill={centro}
          />
          {/* medio rombo en los bordes para enlazar la guarda */}
          <path d="M0 16h2v4h2v4H2v4H0z" fill={centro} />
          <path d="M48 16h-2v4h-2v4h2v4h2z" fill={centro} />
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#${id})`} />
    </svg>
  );
}
