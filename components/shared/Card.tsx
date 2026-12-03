import { HTMLAttributes, ReactNode } from "react";
import Divider from "./Divider";
import { cn } from "@/lib/utils";

interface CardPropsInterface extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  divider?: boolean;
  children: ReactNode;
}

const Card = ({
  title,
  divider = false,
  children,
  className,
  ...props
}: CardPropsInterface) => {
  return (
    <div
      className={cn(
        "bg-gray-100 py-6 px-4 shadow-lg rounded-lg border border-gray-200 space-y-2",
        className,
      )}
      {...props}
    >
      {title && (
        <h2 className="text-lg font-semibold capitalize text-gray-700">
          {title}
        </h2>
      )}
      {divider && <Divider />}
      {children && <>{children}</>}
    </div>
  );
};

export default Card;
