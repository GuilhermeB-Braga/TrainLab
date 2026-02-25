interface ButtonProps {
  text?: string;
  textSize?: string;
  reverse?: boolean;
  icon?: React.ElementType | false;
  onClick?: () => void;
  disabled?: boolean;
  otherStyles?: string;
  styleMode?:
    | "default"
    | "default-bordered"
    | "secondary"
    | "secondary-bordered";
  textColor?: 'black' | 'white' | 'transparent'
}

export default function Button({
  styleMode = "default",
  icon: Icon,
  text,
  textSize,
  reverse,
  disabled,
  otherStyles,
}: ButtonProps) {
  const stylesMap = {
    default: "bg-primary hover:bg-primary-hover",
    "default-bordered":
      " border border-primary text-primary hover:bg-primary hover:text-text-main",
    secondary: "bg-secondary hover:bg-secondary-hover text-black",
    "secondary-bordered":
      " border border-secondary text-secondary hover:bg-secondary hover:text-text-main",
  };

  return (
    <button
      disabled={disabled}
      onClick={() => (window.location.href = "/treinos")}
      style={{ fontSize: textSize }}
      className={`
        cursor-pointer py-2.5 px-5
        rounded-full font-medium
        ${stylesMap[styleMode]} flex items-center justify-center gap-2 ${reverse && "flex-row-reverse"}
        ${otherStyles}
        `}
    >
      {text && text}
      {Icon && <Icon />}
    </button>
  );
}
