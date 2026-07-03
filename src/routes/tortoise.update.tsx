import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/tortoise/update")({
  component: () => <Navigate to="/tortoise/complete" />,
});
