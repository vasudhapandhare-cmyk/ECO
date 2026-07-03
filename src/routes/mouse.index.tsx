import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { MOUSE } from "@/lib/scenarios";

export const Route = createFileRoute("/mouse/")({
  head: () => ({ meta: [{ title: "Mouse — Waste Warrior" }] }),
  component: MouseIntro,
});

function MouseIntro() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-amber-200 to-amber-500">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-end px-5 pb-8">
          <div className="text-[7rem] leading-none drop-shadow-2xl">🐭</div>
          <div className="mt-2 w-full rounded-3xl border-[3px] border-amber-900 bg-amber-50 p-4 shadow-2xl">
            <p className="text-center text-base font-bold text-amber-950">
              "{MOUSE.mentorIntro}"
            </p>
            <p className="mt-2 text-center text-xs font-semibold text-amber-800">
              {MOUSE.scenarios.length} waste decisions ahead.
            </p>
          </div>
          <div className="mt-4 w-full">
            <BigButton onClick={() => navigate({ to: "/mouse/recycle" })}>Begin Decisions ➡</BigButton>
          </div>
        </div>
      </div>
    </div>
  );
}
