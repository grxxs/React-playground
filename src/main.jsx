import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import "./index.css";
import "./snake.css";

import App from "./App.jsx";
import Content from "./Content.jsx";
import MainPage from "./MainPage.jsx";
import Error from "./Pages/Error.jsx";
import FoodList from "./Pages/FoodList.jsx";
import Cards from "./Pages/Cards.jsx";
import CarCounter from "./Pages/CarCounter.jsx";
import Colors from "./Pages/Colors.jsx";
import ToDo from "./Pages/ToDo.jsx";
import Clock from "./Pages/Clock.jsx";
import Snake from "./Pages/Snake.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <Error />,
    children: [
      {
        path: "/test",
        element: <Content />,
      },
      {
        path: "/",
        element: <MainPage />,
      },
      {
        path: "/food-list",
        element: <FoodList />,
      },
      {
        path: "/cards",
        element: <Cards />,
      },
      {
        path: "/cars",
        element: <CarCounter />,
      },
      {
        path: "/colors",
        element: <Colors />,
      },
      {
        path: "/to-do",
        element: <ToDo />,
      },
      {
        path: "/clock",
        element: <Clock />,
      },
      {
        path: "/snake",
        element: <Snake />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
