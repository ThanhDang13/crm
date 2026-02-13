import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { RandomPage } from "@/routes/about";

export const Route = createFileRoute("/")({
  component: Index
});

function Index() {
  return (
    <div className="p-2">
      <h3>Welcome Home!</h3>
      <button onClick={() => toast("My first toast")}>Give me a toast</button>
      <RandomPage />
    </div>
  );
}
