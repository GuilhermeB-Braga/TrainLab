import type { HTMLAttributes, ReactNode } from "react";

interface ListCardItemProps extends HTMLAttributes<HTMLLIElement> {
  children: ReactNode;
  onClick?: () => void;
}

export default function ListCardItem({
  children,
  onClick,
  ...props
}: ListCardItemProps) {
  return (
    <li
      {...props}
      className="bg-bg-dark p-5 rounded-2xl hover:bg-bg-light cursor-pointer"
      onClick={onClick}
    >
      {children}
    </li>
  );
}
