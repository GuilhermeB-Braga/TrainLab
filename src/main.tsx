import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import Workouts from "./pages/Workouts/index.tsx";
import WorkoutDetails from "./pages/WorkoutDetails/index.tsx";
import CreateWorkout from "./pages/CreateWorkout/index.tsx";
import EditWorkout from "./pages/EditWorkout/index.tsx";
import CreateExercise from "./pages/CreateExercise/index.tsx";
import EditExercise from "./pages/EditExercise/index.tsx";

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
    element: <WorkoutDetails />,
  },
  {
    path: "/treinos/create",
    element: <CreateWorkout />,
  },
  {
    //Editar treino
    path: "/treinos/:id/edit",
    element: <EditWorkout />,
  },
  {
    //Criar Exercício
    path: "/treinos/:id/exercises/create",
    element: <CreateExercise />,
  },
  {
    //Editar Exercício
    path: "/treinos/exercises/:id/edit",
    element: <EditExercise />,
  }
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={routes} />
  </StrictMode>,
);
