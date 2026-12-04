import { cn } from "@/lib/utils";
export function Badge({ className, ...p }) {
  return <span className={cn("inline-block rounded-full px-3 text-xs font-bold", className)} {...p} />;
}
