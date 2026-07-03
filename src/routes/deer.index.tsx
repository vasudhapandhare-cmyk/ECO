import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { BigButton } from "@/components/GameFrame";
import { HUD } from "@/components/HUD";
import { DEER } from "@/lib/scenarios";

export const Route = createFileRoute("/deer/")({
  head: () => ({ meta: [{ title: "Deer — Nature Friends" }] }),
  component: DeerIntro,
});

function DeerIntro() {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-lime-200 to-emerald-500">
      <div className="relative z-10 flex min-h-screen flex-col">
        <HUD showBack />
        <div className="flex flex-1 flex-col items-center justify-end px-5 pb-8">
          <div className="text-[7rem] leading-none drop-shadow-2xl">🦌</div>
          <div className="mt-2 w-full rounded-3xl border-[3px] border-amber-900 bg-amber-50 p-4 shadow-2xl">
            <p className="text-center text-base font-bold text-amber-950">
              "{DEER.mentorIntro}"
            </p>
            <p className="mt-2 text-center text-xs font-semibold text-emerald-800">
              {DEER.scenarios.length} decisions for nature ahead.
            </p>
          </div>
          <div className="mt-4 w-full">
            <BigButton onClick={() => navigate({ to: "/deer/plant" })}>Begin Decisions ➡</BigButton>
          </div>
        </div>
      </div>
    </div>
  );
}
