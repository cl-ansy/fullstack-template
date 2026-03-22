import { createBrowserRouter } from "react-router";

import { Layout } from "./Layout";
import { Home } from "./pages/Home";
import { Settings } from "./pages/Settings";

export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "settings", Component: Settings },
    ],
  },
]);
