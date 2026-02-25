import type { ReactNode } from "react";

interface ContainerProps {
  children?: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <main
      className={`
        p-5 min-h-screen w-full flex-5
        relative
    `}
    >
      {children}
    </main>
  );
}
