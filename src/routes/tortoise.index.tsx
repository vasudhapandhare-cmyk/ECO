import { createFileRoute, useNavigate } from "@tanstack/react-router";
import tortoise from "@/assets/tortoise.png";
import garden from "@/assets/healthy-garden.jpg";
import { BigButton } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { TORTOISE } from "@/lib/scenarios";

export const Route = createFileRoute("/tortoise/")({
  head: () => ({ meta: [{ title: "Tortoise — Healthy Me" }] }),
  component: TortoiseIntro,
});

function TortoiseIntro() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <img src={garden} alt="" className="absolute inset-0 h-full w-full object-cover" width={768} height={1024} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-900/50" />
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-end px-5 pb-8">
          <img
            src={tortoise}
            alt="Tortoise"
            className="h-44 w-44 drop-shadow-[0_8px_20px_rgba(0,0,0,0.5)]"
            style={{ animation: "blink 4s ease-in-out infinite" }}
            width={768}
            height={768}
          />
          <div className="mt-2 w-full rounded-3xl border-[3px] border-amber-900 bg-amber-50 p-4 shadow-2xl">
            <p className="text-center text-base font-bold text-amber-950">
              "{TORTOISE.mentorIntro}"
            </p>
            <p className="mt-2 text-center text-xs font-semibold text-emerald-800">
              {TORTOISE.scenarios.length} real-life decisions ahead.
            </p>
          </div>
          <div className="mt-4 w-full">
            <BigButton onClick={() => navigate({ to: "/tortoise/sorting" })}>
              Begin Decisions ➡
            </BigButton>
          </div>
        </div>
      </div>
      <style>{`@keyframes blink { 0%,92%,100%{transform:scale(1)} 95%{transform:scaleY(0.9)} }`}</style>
    </div>
  );
}
