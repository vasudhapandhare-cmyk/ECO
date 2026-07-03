import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/mouse/energy")({
  component: () => <Navigate to="/mouse/recycle" />,
});
