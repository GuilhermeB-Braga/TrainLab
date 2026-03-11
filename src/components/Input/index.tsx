import type { ChangeEvent } from "react";

interface InputProps {
  inputId: string;
  name: string;
  label: string;
  type: "text" | "number";
  value: string | number | undefined;
  placeholder?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Input({
  inputId,
  label,
  placeholder,
  type,
  value,
  name,
  onChange,
}: InputProps) {
  return (
    <div
      className="
      group flex flex-col gap-1.5 rounded-2xl 
    "
    >
      <label
        className="group cursor-pointer text-sm text-text-main"
        htmlFor={inputId}
      >
        {label}:
      </label>

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="
          border border-transparent font-light cursor-pointer bg-bg-light focus:outline-none
          rounded-[18px] placeholder:text-sm px-4 py-2.5 focus:border-primary"
      />
    </div>
  );
}
