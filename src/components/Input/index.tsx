import type { ChangeEvent } from "react";

interface InputProps {
  inputId: string;
  name: string;
  label: string;
  type: "text" | "number" | "textarea";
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
    <div className="flex flex-col gap-1.5">
      <label className="cursor-pointer text-sm" htmlFor={inputId}>
        {label}:
      </label>

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        className="border bg-bg-dark border-transparent rounded-xl px-2.5 py-1.5 font-light cursor-pointer"
        onChange={onChange}
      />
    </div>
  );
}
