import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { createHashRouter } from "react-router";
import "./index.css";
import { RootLayout } from "./components/RootLayout";
import { IndexPage } from "./pages/IndexPage";
import { ClubListPage } from "./pages/ClubListPage";
import { ClubDetailPage } from "./pages/ClubDetailPage";
import { EngineeringTeamPage } from "./pages/EngineeringTeamPage";

const API_URL = "https://api.example.com/club-trial-gas-cache.json";

const router = createHashRouter([
  {
    path: "/",
    Component: RootLayout,
    id: "root-data",
    loader: async () => {
      const res = await fetch(`${API_URL}?date=${new Date().getTime()}`);
      const data = await res.json();
      return { data };
    },
    children: [
      {
        index: true,
        Component: IndexPage,
      },
      {
        path: "clubs",
        children: [
          {
            index: true,
            Component: ClubListPage,
          },
          {
            path: ":clubId",
            Component: ClubDetailPage,
          },
        ],
      },
      {
        path: "engineering-team",
        Component: EngineeringTeamPage,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
