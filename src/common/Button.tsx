import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "./utils";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "link";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      fullWidth = false,
      ...props
    },
    ref
  ) => {
    const baseStyles = "rounded-lg font-semibold transition-colors";
    const sizeStyles = {
      sm: "px-3 py-1 text-sm",
      md: "px-4 py-2",
      lg: "px-6 py-2 text-lg",
    };
    const variantStyles = {
      primary:
        "bg-[var(--color-accent)] text-white hover:bg-[var(--color-accent-dark)] shadow disabled:opacity-50 disabled:cursor-not-allowed",
      secondary:
        "bg-[var(--color-card)] text-[var(--color-text)] hover:bg-[var(--color-border)] border border-[var(--color-border)] disabled:opacity-50 disabled:cursor-not-allowed",
      danger:
        "border border-red-200 text-red-600 bg-transparent hover:bg-red-50",
      link: "text-[var(--color-accent)] hover:text-red-400 p-0",
    };
    const widthStyles = fullWidth ? "w-full" : "";

    return (
      <button
        className={cn(
          baseStyles,
          sizeStyles[size],
          variantStyles[variant],
          widthStyles,
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
