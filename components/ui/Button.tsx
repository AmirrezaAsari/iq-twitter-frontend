"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "accent";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      isLoading = false,
      fullWidth = false,
      type = "button",
      className = "",
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const base =
      "rounded-2xl font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg";
    const variants = {
      primary:
        "bg-primary text-white hover:bg-primary/90 focus:ring-primary active:scale-[0.98]",
      secondary:
        "bg-secondary text-white hover:bg-secondary/90 focus:ring-secondary active:scale-[0.98]",
      outline:
        "border-2 border-primary text-primary bg-transparent hover:bg-primary/5 focus:ring-primary active:scale-[0.98]",
      ghost:
        "text-primary hover:bg-primary/10 focus:ring-primary active:scale-[0.98]",
      accent:
        "bg-accent text-text hover:bg-accent/90 focus:ring-accent active:scale-[0.98]",
    };
    const sizes = {
      sm: "p-2 text-sm",
      md: "p-3 text-base",
      lg: "p-4 text-lg",
    };

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={`${base} ${variants[variant]} ${sizes[size]} ${
          fullWidth ? "w-full" : ""
        } ${className}`}
        {...props}
      >
        {isLoading ? (
          <span className="inline-flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Loading...
          </span>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
