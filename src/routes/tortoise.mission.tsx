import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/tortoise/mission")({
  component: () => <Navigate to="/tortoise/complete" />,
});
