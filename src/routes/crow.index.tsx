import { createFileRoute, useNavigate } from "@tanstack/react-router";
import crow from "@/assets/crow.png";
import { BigButton } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { CROW } from "@/lib/scenarios";

export const Route = createFileRoute("/crow/")({
  head: () => ({ meta: [{ title: "Crow — Save Water" }] }),
  component: CrowIntro,
});

function CrowIntro() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky-300 to-sky-600">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-end px-5 pb-8">
          <img src={crow} alt="Crow" className="h-44 w-44 drop-shadow-2xl" />
          <div className="mt-2 w-full rounded-3xl border-[3px] border-amber-900 bg-amber-50 p-4 shadow-2xl">
            <p className="text-center text-base font-bold text-amber-950">
              "{CROW.mentorIntro}"
            </p>
            <p className="mt-2 text-center text-xs font-semibold text-sky-800">
              {CROW.scenarios.length} water decisions ahead.
            </p>
          </div>
          <div className="mt-4 w-full">
            <BigButton onClick={() => navigate({ to: "/crow/water" })}>Begin Decisions ➡</BigButton>
          </div>
        </div>
      </div>
    </div>
  );
}
