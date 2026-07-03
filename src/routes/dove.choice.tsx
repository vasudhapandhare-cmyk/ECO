import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ScenarioPlayer } from "@/components/Scenario";
import { useGameState } from "@/lib/game-state";
import { DOVE } from "@/lib/scenarios";

export const Route = createFileRoute("/dove/choice")({
  head: () => ({ meta: [{ title: "Community Choice Challenge" }] }),
  component: DoveChoice,
});

function DoveChoice() {
  const navigate = useNavigate();
  const { markDoveActivity, addReward, adjustHealth } = useGameState();

  return (
    <ScenarioPlayer
      config={DOVE}
      onFinish={({ correctCount, total }) => {
        if (correctCount >= Math.ceil(total * 0.6)) {
          addReward(30, 15);
          adjustHealth(5);
        }
        markDoveActivity("choice");
        navigate({ to: "/dove" });
      }}
    />
  );
}
