import { CALLA } from "./invite/shapes";

const STEMS = [
  "translate(8 66) rotate(-20) scale(.68)",
  "translate(312 66) rotate(20) scale(-.68 .68)",
  "translate(84 -4) scale(.8)",
];

interface Props {
  className?: string;
  /** Paper colour behind the flowers, so the front stem covers the others. */
  paper?: string;
}

export default function Callas({ className = "", paper = "#fcf8f2" }: Props) {
  return (
    <svg
      viewBox="0 0 320 290"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {STEMS.map((transform) => (
        <g key={transform} transform={transform}>
          {CALLA.map((d, i) => (
            <path key={d} d={d} pathLength={100} fill={i === 0 ? paper : "none"} />
          ))}
        </g>
      ))}
    </svg>
  );
}
