import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "outline" | "ghost" | "icon";
type ButtonSize = "sm" | "md";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary hover:bg-primary-container hover:text-on-primary-container active:opacity-90",
  outline:
    "border border-primary text-primary hover:bg-primary-container/10 active:bg-primary-container/20",
  ghost:
    "text-on-surface-variant hover:bg-surface-container-high active:bg-surface-container-highest",
  icon: "text-on-surface-variant hover:bg-surface-container-high active:bg-surface-container-highest",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-sm py-xs text-body-sm rounded-lg",
  md: "px-md py-sm text-body-md rounded-lg",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className = "", children, ...props }, ref) => {
    const isIcon = variant === "icon";
    return (
      <button
        ref={ref}
        className={`inline-flex items-center justify-center gap-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${isIcon ? "p-sm rounded-lg" : sizeStyles[size]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
