import type { ChangeEvent } from "react";

interface RadioProps {
  inputId: string;
  name: string;
  label: string;
  formValue: string;
  radioTags: string[][];
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function Radio({
  label,
  formValue,
  radioTags,
  onChange,
}: RadioProps) {
  return (
    <>
      <span className="block text-sm cursor-pointer">{label}</span>
      <div className="flex flex-wrap gap-2">
        {radioTags.map((tag) => (
          <label
            key={tag[0]}
            className={`flex-1 min-w-25 text-center p-1 rounded-full cursor-pointer transition-all text-sm ${
              formValue === tag[0]
                ? "bg-primary text-white shadow-md"
                : "bg-primary/30 text-text-muted"
            }`}
          >
            <input
              type="radio"
              name="level"
              value={tag[0]}
              onChange={onChange}
              checked={formValue === tag[0]}
              className="hidden"
            />
            {tag[1]}
          </label>
        ))}
      </div>
    </>
  );
}
