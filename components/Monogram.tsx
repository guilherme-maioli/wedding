interface Props {
  className?: string;
}

/**
 * The couple's monogram: the J and G from the wax seal. It takes the text
 * colour and is sized by font-size (it is 1.3em tall). Every page, the footer
 * and the language modal use it.
 */
export default function Monogram({ className = "" }: Props) {
  return (
    <span
      role="img"
      aria-label="J & G"
      className={`inline-block h-[1.3em] w-[0.7em] bg-current align-middle [mask:url(/brand/monograma-letras.png)_center/contain_no-repeat] [-webkit-mask:url(/brand/monograma-letras.png)_center/contain_no-repeat] ${className}`}
    />
  );
}
