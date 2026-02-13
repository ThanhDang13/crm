import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { Toaster } from "sonner";

const RootLayout = () => (
  <>
    <div className="p-2 flex gap-2">
      <Link to="/" className="[&.active]:font-bold">
        Home
      </Link>{" "}
      <Link to="/about" className="[&.active]:font-bold">
        About
      </Link>
      <Link to="/test" className="[&.active]:font-bold">
        Test
      </Link>
      <Link to="/form" className="[&.active]:font-bold">
        Form
      </Link>
    </div>
    <hr />
    <Outlet />
    <Toaster />
  </>
);

export const Route = createRootRoute({ component: RootLayout });
