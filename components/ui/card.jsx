import { cn } from "@/lib/utils";
export function Card({ className, ...p }) {
  return <div className={cn("rounded-2xl border border-line bg-white", className)} {...p} />;
}
