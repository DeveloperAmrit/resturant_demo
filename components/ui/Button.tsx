import * as React from "react";
import { cn } from "@/lib/utils";

// I'll skip radix-ui slot for now and just use simple button
// Actually, I don't have class-variance-authority installed. I should install it or just write simple classes.
// I'll write simple classes for now to save time on installs, or I can install it.
// It's better to install `class-variance-authority` for cleaner code.
// But I'll stick to `clsx` and `tailwind-merge` which I have.

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-amber-600 text-white hover:bg-amber-700 shadow-sm",
      secondary: "bg-stone-900 text-white hover:bg-stone-800 shadow-sm",
      outline: "border-2 border-stone-900 text-stone-900 hover:bg-stone-50",
      ghost: "text-stone-900 hover:bg-stone-100",
    };

    const sizes = {
      sm: "h-9 px-4 text-xs",
      md: "h-11 px-6 text-sm",
      lg: "h-14 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 disabled:pointer-events-none disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
