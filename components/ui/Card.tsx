"use client";

import { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "elevated" | "outlined";
}

export function Card({
  variant = "elevated",
  className = "",
  children,
  ...props
}: CardProps) {
  const variants = {
    elevated: "bg-white shadow-lg rounded-2xl border border-gray-100",
    outlined: "bg-white border-2 border-gray-200 rounded-2xl",
  };

  return (
    <div
      className={`p-3 transition-shadow duration-200 hover:shadow-soft-lg ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={`mb-3 ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className = "",
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h2 className={`text-lg font-semibold text-text ${className}`} {...props} />
  );
}

export function CardContent({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={className} {...props} />;
}
