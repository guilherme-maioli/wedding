import type { ReactNode } from "react";

interface Props {
  title: string;
  children?: ReactNode;
}

export default function PageHeader({ title, children }: Props) {
  return (
    <header className="mx-auto mb-12 max-w-xl text-center">
      <h1 className="section-title">{title}</h1>
      {children && <p className="mt-4 text-base leading-relaxed text-ink-soft">{children}</p>}
    </header>
  );
}
