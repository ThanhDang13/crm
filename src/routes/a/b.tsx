import { createFileRoute, useParams, useSearch } from "@tanstack/react-router";

export const Route = createFileRoute("/a/b")({
  component: RouteComponent
});

function RouteComponent() {
  return <div>Hello "/a/b"!</div>;
}
