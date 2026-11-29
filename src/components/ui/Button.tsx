import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", disabled, ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors",
                    "disabled:opacity-50 disabled:cursor-not-allowed",
          {
            // Variants
            "bg-primary text-on-primary hover:bg-primary-hover": variant === "primary",
            "border border-border bg-surface2 text-text hover:border-gold/60": variant === "outline",
            "text-text hover:bg-surface": variant === "ghost",
            // Sizes
            "h-9 px-4 text-sm": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
          },
          className
        )}
        ref={ref}
        disabled={disabled}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export interface ButtonLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const ButtonLink = React.forwardRef<HTMLAnchorElement, ButtonLinkProps>(
  ({ className, variant = "primary", size = "md", href, ...props }, ref) => {
    return (
      <Link
        href={href}
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-lg font-medium transition-colors",
                    {
            // Variants
            "bg-primary text-on-primary hover:bg-primary-hover": variant === "primary",
            "border border-border bg-surface2 text-text hover:border-gold/60": variant === "outline",
            "text-text hover:bg-surface": variant === "ghost",
            // Sizes
            "h-9 px-4 text-sm": size === "sm",
            "h-10 px-4 text-sm": size === "md",
            "h-12 px-6 text-base": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);
ButtonLink.displayName = "ButtonLink";

export { Button, ButtonLink };


