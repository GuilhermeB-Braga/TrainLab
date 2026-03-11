import type { ChangeEvent } from "react";

interface TextAreaProps {
  textareaId: string;
  name: string;
  label: string;
  value: string | undefined;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function TextArea({
  textareaId,
  name,
  value,
  onChange,
  label
}: TextAreaProps) {
  return (
    <div
      className="
      group flex flex-col gap-1.5 rounded-2xl 
    "
    >
      <label
        className="group cursor-pointer text-sm text-text-main"
        htmlFor={textareaId}
      >
        {label}:
      </label>

      <textarea
        id={textareaId}
        name={name}
        value={value}
        onChange={onChange}
        placeholder="Treino focado em..."
        className="
          border border-transparent font-light cursor-pointer bg-bg-light focus:outline-none
          rounded-[18px] placeholder:text-sm px-4 py-2.5 focus:border-primary resize-none"
      />
    </div>
  );
}
