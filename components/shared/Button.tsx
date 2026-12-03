import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>;

const Button = ({ className, children, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        "w-full cursor-pointer rounded-lg bg-indigo-500 py-2 px-4 text-sm font-semibold text-white transition",
        "hover:bg-indigo-700 active:scale-[0.99] disabled:opacity-60",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
