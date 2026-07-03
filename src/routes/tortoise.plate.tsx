import { createFileRoute, Navigate } from "@tanstack/react-router";

export const Route = createFileRoute("/tortoise/plate")({
  component: () => <Navigate to="/tortoise/sorting" />,
});
