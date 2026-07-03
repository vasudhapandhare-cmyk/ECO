import { useGameState } from "@/lib/game-state";
import { Link } from "@tanstack/react-router";

const avatarEmoji: Record<string, string> = { boy: "👦", girl: "👧", custom: "🧒" };

export function HUD({ showBack = false }: { showBack?: boolean }) {
  const { state } = useGameState();
  const xpInLevel = state.xp % 100;
  const health = state.health;
  const healthColor =
    health >= 70
      ? "from-lime-300 to-emerald-400"
      : health >= 40
      ? "from-amber-300 to-orange-400"
      : "from-rose-400 to-red-500";
  const heart = health >= 70 ? "💚" : health >= 40 ? "💛" : "❤️";

  return (
    <div className="sticky top-0 z-20 w-full bg-gradient-to-b from-emerald-900/85 to-emerald-900/40 backdrop-blur-md px-3 py-2">
      <div className="mx-auto flex max-w-md items-center gap-2 text-white">
        <div className="flex items-center gap-2 rounded-full bg-white/15 px-2 py-1 ring-1 ring-white/20">
          <span className="text-xl drop-shadow">{avatarEmoji[state.avatar]}</span>
          <span className="text-xs font-bold">Lv {state.level}</span>
        </div>
        <div className="flex-1 space-y-1">
          <div className="h-3 w-full overflow-hidden rounded-full bg-black/30 ring-1 ring-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lime-300 to-emerald-400 shadow-[0_0_10px_rgba(163,230,53,0.6)] transition-all"
              style={{ width: `${xpInLevel}%` }}
            />
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-black/30 ring-1 ring-white/20"
            title={`Eco-Basti Health: ${health}/100`}
          >
            <div
              className={`h-full rounded-full bg-gradient-to-r ${healthColor} transition-all`}
              style={{ width: `${health}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] font-semibold tracking-wide opacity-90">
            <span>⭐ {state.xp} XP</span>
            <span>
              {heart} Basti {health}/100
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1 rounded-full bg-amber-400/95 px-2.5 py-1 text-amber-950 ring-1 ring-amber-200 shadow">
          <span>🪙</span>
          <span className="text-sm font-extrabold">{state.coins}</span>
        </div>
        {showBack && (
          <Link
            to="/map"
            className="rounded-full bg-white/15 px-2 py-1 text-xs font-bold ring-1 ring-white/20 hover:bg-white/25"
          >
            🗺️
          </Link>
        )}
      </div>
    </div>
  );
}
