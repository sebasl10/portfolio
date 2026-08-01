import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  index?: number;
  className?: string;
};

export function Reveal({ children, index = 0, className = "" }: Props) {
  return (
    <div
      className={`reveal ${className}`}
      style={index ? ({ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
