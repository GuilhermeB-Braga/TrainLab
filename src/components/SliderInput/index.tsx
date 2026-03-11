import type { ChangeEvent } from "react";

interface InputProps {
  inputId: string;
  name: string;
  label: string;
  value: number;
  placeholder?: string;
  steps?: number;
  max?: number;
  min?: number;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
}

export default function SliderInput({
  inputId,
  label,
  placeholder,
  value,
  name,
  onChange,
  steps,
  max = 100,
  min = 1,
}: InputProps) {
  const sliderStyles = {
    "--value": `${value}%`,
  } as React.CSSProperties;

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

      <div className="relative h-7.5">
        <input
          id={inputId}
          name={name}
          type="range"
          value={value}
          placeholder={placeholder}
          onChange={onChange}
          style={sliderStyles}
          step={steps}
          max={max}
          min={min}
          className="absolute z-999 cursor-pointer w-full h-full opacity-0 "
        />

        <div className="bg-bg-light p-1 rounded-full">
          <div
            style={{ width: value / max * 100 + '%' }}
            className="bg-primary h-7 rounded-full cursor-pointer relative"
          />
        </div>
        <p className="absolute right-1 top-2 font-medium mr-2 text-text-light">
          {value}
        </p>
      </div>
    </div>
  );
}
