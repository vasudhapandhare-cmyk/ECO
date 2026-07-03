import type { ReactNode } from "react";

export function GameFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-sky-200 via-emerald-100 to-amber-100">
      <div className={`mx-auto flex min-h-screen w-full max-w-md flex-col ${className}`}>
        {children}
      </div>
    </div>
  );
}

export function WoodPanel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-3xl border-[3px] border-amber-900/80 bg-gradient-to-b from-amber-100 to-amber-200 p-4 shadow-[0_8px_0_rgba(120,53,15,0.4),0_12px_24px_rgba(0,0,0,0.2)] ${className}`}
    >
      {children}
    </div>
  );
}

export function BigButton({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const styles =
    variant === "primary"
      ? "bg-gradient-to-b from-emerald-400 to-emerald-600 text-white border-emerald-800 shadow-[0_6px_0_#065f46]"
      : variant === "secondary"
      ? "bg-gradient-to-b from-amber-300 to-amber-500 text-amber-950 border-amber-800 shadow-[0_6px_0_#92400e]"
      : "bg-white/80 text-emerald-900 border-emerald-700 shadow-[0_4px_0_#065f46]";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex w-full items-center justify-center gap-2 rounded-2xl border-[3px] px-6 py-3.5 text-lg font-extrabold tracking-wide transition-transform active:translate-y-1 active:shadow-none disabled:opacity-50 ${styles} ${className}`}
    >
      {children}
    </button>
  );
}
