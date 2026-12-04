import { cva } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-xl border-2 font-bold transition-colors",
  {
    variants: {
      variant: {
        default: "border-teal bg-teal text-white hover:bg-teal-2",
        ghost: "border-teal bg-transparent text-teal hover:bg-mist",
        sun: "border-sun bg-sun text-[#1b1500] hover:brightness-95",
      },
      size: { default: "px-6 py-3", sm: "px-4 py-1.5 text-sm" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
);

export function Button({ className, variant, size, href, children, ...props }) {
  const C = href ? "a" : "button";
  return <C href={href} className={cn(button({ variant, size }), className)} {...props}>{children}</C>;
}
