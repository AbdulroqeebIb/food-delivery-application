import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import RestaurantPage from "./RestaurantPage.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RestaurantPage />
  </StrictMode>,
);
