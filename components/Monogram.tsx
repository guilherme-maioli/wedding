interface Props {
  className?: string;
}

/**
 * The couple's monogram. Every page, the footer and the envelope seal use this
 * component, so swapping the artwork here swaps it across the site.
 */
export default function Monogram({ className = "" }: Props) {
  return (
    <span className={`font-serif font-medium leading-none whitespace-nowrap ${className}`}>
      J<span className="italic text-[0.78em]">&amp;</span>G
    </span>
  );
}
