import type { ReactNode } from "react";

interface ContainerProps {
  children?: ReactNode;
}

export default function Container({ children }: ContainerProps) {
  return (
    <main
      className={`
       min-h-screen w-full flex-5 p-5
    `}
    >
      {children}
    </main>
  );
}
