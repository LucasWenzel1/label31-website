import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex min-h-[44px] items-center justify-center gap-2.5 overflow-hidden font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-stamp focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-45",
  {
    variants: {
      variant: {
        outline:
          "border border-bone bg-transparent px-5 py-3.5 text-bone hover:bg-bone hover:text-ink",
        chrome:
          "border border-transparent bg-chrome-sheen px-5 py-3.5 font-semibold text-ink hover:brightness-105",
        solid:
          "border border-bone bg-bone px-5 py-3.5 font-semibold text-ink hover:bg-stamp",
        ghost:
          "bg-transparent px-3 py-2 text-fog underline underline-offset-4 hover:text-bone",
      },
    },
    defaultVariants: {
      variant: "outline",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
