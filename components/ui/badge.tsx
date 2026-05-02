import { cn } from "@/lib/utils";

const toneMap = {
  neutral: "bg-muted text-muted-foreground",
  success: "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200",
  warning: "bg-amber-100 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200",
  danger: "bg-red-100 text-red-800 dark:bg-red-500/15 dark:text-red-200"
};

export function Badge({
  tone = "neutral",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & { tone?: keyof typeof toneMap }) {
  return (
    <span
      className={cn("inline-flex items-center rounded px-2 py-1 text-xs font-semibold", toneMap[tone], className)}
      {...props}
    />
  );
}
