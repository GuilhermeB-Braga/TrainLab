import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Workouts from "./pages/Workouts/index.tsx";
import WorkoutDetails from "./pages/WorkoutDetails/index.tsx";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/treinos",
    element: <Workouts />,
  },
  {
    path: "/treinos/:id",
    element: <WorkoutDetails/>
  }
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);
