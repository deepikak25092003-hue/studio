import { cn } from "@/lib/utils";

export function SiteLogo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-7 w-7 text-primary"
      >
        <path d="M12 2a5.5 5.5 0 0 0-5.5 5.5c0 1.63.73 3.1 1.87 4.1L5 15.5V22h14v-6.5l-3.37-3.9a5.5 5.5 0 0 0 1.87-4.1A5.5 5.5 0 0 0 12 2Z" />
        <path d="M12 2v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
      </svg>
      <h1 className="truncate text-xl font-bold text-foreground">MindfulFlow</h1>
    </div>
  );
}
