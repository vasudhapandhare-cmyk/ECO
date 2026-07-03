import { createFileRoute, useNavigate } from "@tanstack/react-router";
import splashBg from "@/assets/splash-village.jpg";
import tortoise from "@/assets/tortoise.png";
import { BigButton } from "@/components/GameFrame";
import { useGameState } from "@/lib/game-state";

export const Route = createFileRoute("/welcome")({
  head: () => ({
    meta: [
      { title: "Welcome — Eco-Basti" },
      { name: "description", content: "Begin your eco adventure with Tortoise and friends." },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const navigate = useNavigate();
  const { state } = useGameState();

  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={splashBg} alt="" className="absolute inset-0 h-full w-full object-cover" width={768} height={1280} />
      <div className="absolute inset-0 bg-gradient-to-b from-sky-200/30 via-transparent to-emerald-900/60" />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-md flex-col items-center justify-between px-6 py-10">
        <div className="text-center">
          <h1
            className="text-5xl font-black text-white drop-shadow-[0_4px_0_rgba(6,95,70,1)]"
            style={{ fontFamily: "Georgia, serif" }}
          >
            ECO-BASTI
          </h1>
          <p className="mt-1 text-base font-bold italic text-amber-100 drop-shadow">Guardians of Change</p>
        </div>
        <div className="relative">
          <img
            src={tortoise}
            alt="Friendly Tortoise"
            className="h-56 w-56 drop-shadow-[0_10px_20px_rgba(0,0,0,0.4)]"
            style={{ animation: "wave 3s ease-in-out infinite" }}
            width={768}
            height={768}
          />
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-2xl border-2 border-emerald-700 bg-white px-3 py-1 text-sm font-bold text-emerald-900 shadow-lg">
            Hi {state.name || "friend"}!
          </div>
        </div>
        <div className="w-full space-y-3">
          <BigButton onClick={() => navigate({ to: state.name ? "/map" : "/profile" })}>
            ▶ Play
          </BigButton>
          <div className="grid grid-cols-2 gap-3">
            <BigButton variant="secondary" onClick={() => alert("Eco-Basti: an educational adventure for ages 8–14.")}>
              📖 About
            </BigButton>
            <BigButton variant="ghost" onClick={() => alert("Settings coming soon.")}>
              ⚙ Settings
            </BigButton>
          </div>
        </div>
      </div>
      <style>{`@keyframes wave { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }`}</style>
    </div>
  );
}
