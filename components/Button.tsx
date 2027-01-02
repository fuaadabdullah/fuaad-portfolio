import React from "react";
import { clsx } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "button button-primary",
  secondary: "button button-secondary",
  ghost: "button button-secondary",
};

const sizes: Record<Size, string> = {
  sm: "text-sm",
  md: "",
  lg: "text-lg",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  asChild?: boolean;
}

export default function Button({
  className,
  variant = "secondary",
  size = "md",
  children,
  ...props
}: ButtonProps): React.JSX.Element {
  return (
    <button className={clsx(variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}
