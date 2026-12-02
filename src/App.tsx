import Layout from "./components/Layout";
import Home from "./pages/Home";
import Privacy from "./pages/Privacy";
import Support from "./pages/Support";

/**
 * Root component. Routing is path-based without a router library: each route
 * has a real HTML file (see scripts/postbuild.mjs) and links are plain anchors.
 */
export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const page = path === "/privacy" ? <Privacy /> : path === "/support" ? <Support /> : <Home />;
  return <Layout>{page}</Layout>;
}
