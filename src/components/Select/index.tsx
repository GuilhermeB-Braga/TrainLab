import { useState, type ChangeEvent } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface SelectProps {
  inputId: string;
  name: string;
  label: string;
  formValue: string;
  optionsList: string[][];
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}

export default function Select({
  label,
  onChange,
  formValue,
  optionsList,
}: SelectProps) {
  const [selectIsOpen, setSelectIsOpen] = useState(false);

  return (
    <div className="flex flex-col gap-1.5">
      <label className="cursor-pointer text-sm">{label}</label>
      <div className="relative w-full">
        <select
          name="muscleGroup"
          value={formValue}
          onChange={onChange}
          onFocus={() => setSelectIsOpen(true)}
          onBlur={() => setSelectIsOpen(false)}
          className="
              bg-bg-light border-transparent cursor-pointer px-4 py-2.5
              border font-light focus:outline-none rounded-[18px] w-full
               placeholder:text-sm  focus:border-primary appearance-none"
        >
          {optionsList.map((option, index) => (
            <option key={index} value={option[0]} className="cursor-pointer">
              {option[1]}
            </option>
          ))}
        </select>
        <IoIosArrowDown
          className={`
                  absolute right-1 pointer-events-none mr-2 top-4
                  ${selectIsOpen && "rotate-180"}
                  `}
        />
      </div>
    </div>
  );
}
