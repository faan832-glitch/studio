import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 32"
      width="180"
      height="28.8"
      {...props}
    >
      {/* Icon: Abstract shape suggesting movement */}
      <g fillRule="evenodd">
        <path d="M0 8 H16 V32 H8 V16 H0 Z" fill="hsl(var(--muted-foreground))" />
        <path d="M12 0 H28 L20 8 H12 Z" fill="hsl(var(--primary))" />
      </g>
      <text
        x="40"
        y="24"
        fontFamily="Poppins, sans-serif"
        fontSize="22"
        fontWeight="700"
        fill="hsl(var(--foreground))"
        letterSpacing="0.5"
      >
        TRANSANKOURI
      </text>
    </svg>
  );
}
