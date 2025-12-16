import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 100 100"
      width="28"
      height="28"
      {...props}
    >
      <defs>
        <path
          id="circlePath"
          d="
            M 10, 50
            a 40,40 0 1,1 80,0
            a 40,40 0 1,1 -80,0
          "
        />
        <path
          id="bottomCirclePath"
          d="
            M 15, 50
            a 35,35 0 1,0 70,0
          "
        />
      </defs>
      <circle cx="50" cy="50" r="49" fill="white" />
      <g fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="50" cy="50" r="48" />
        <path d="M30 65h-5M60 50h10" />
        <circle cx="40" cy="65" r="4" />
        <circle cx="65" cy="65" r="4" />
        <path d="M44 65h17" />
        <path d="M70 65V50H50l-8-10H30v25" />
        <path d="M30 45h-8M30 50h-8M30 55h-8" />
      </g>
      <g
        fontSize="10"
        fontFamily="sans-serif"
        fill="black"
        textAnchor="middle"
        letterSpacing="0.1em"
      >
        <text>
          <textPath href="#circlePath" startOffset="25%">
            TRANSANKOURI
          </textPath>
        </text>
      </g>
      <g
        fontSize="6.5"
        fontFamily="sans-serif"
        fill="black"
        textAnchor="middle"
        letterSpacing="0.1em"
      >
        <text>
          <textPath href="#circlePath" startOffset="75%">
            TRANSPORTE RÁPIDO, SEGURO Y CONFIABLE
          </textPath>
        </text>
      </g>
    </svg>
  );
}
