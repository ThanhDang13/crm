import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/a")({
  component: RouteComponent
});

function RouteComponent() {
  return (
    <div>
      aaa
      <Outlet />
    </div>
  );
}
