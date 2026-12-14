import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  return (
    <div
      className={className}
      data-reveal
      data-reveal-delay={delay}
    >
      {children}
    </div>
  );
}

