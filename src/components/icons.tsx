import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 50"
      width="180"
      height="28"
      {...props}
    >
      <g fill="currentColor">
        {/* Abstract icon suggesting movement/chevrons */}
        <path d="M0 25 L15 10 L30 25 L15 40 Z" />
        <path d="M20 25 L35 10 L50 25 L35 40 Z" />
      </g>
      <text
        x="60"
        y="33"
        fontFamily="Poppins, sans-serif"
        fontSize="28"
        fontWeight="600"
        fill="currentColor"
        letterSpacing="1"
      >
        TRANSANKOURI
      </text>
    </svg>
  );
}
