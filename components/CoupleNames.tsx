interface Props {
  className?: string;
  as?: "h1" | "p";
}

/** "Jessica & Guilherme" in the couple's lettering (see .couple-names). */
export default function CoupleNames({ className = "", as: Tag = "p" }: Props) {
  return (
    <Tag className={`couple-names ${className}`}>
      <span className="cn-line cn-first">Jessica</span>
      <span className="cn-amp"> &amp; </span>
      <span className="cn-line">Guilherme</span>
    </Tag>
  );
}
