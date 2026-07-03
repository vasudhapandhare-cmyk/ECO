import { createFileRoute } from "@tanstack/react-router";
import { ScenarioPlayer } from "@/components/Scenario";
import { TORTOISE } from "@/lib/scenarios";

export const Route = createFileRoute("/tortoise/sorting")({
  head: () => ({ meta: [{ title: "Tortoise Decisions" }] }),
  component: () => <ScenarioPlayer config={TORTOISE} />,
});
