import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { routes } from "./App";
import ThemeCustomizer from "./theme/ThemeCustomizer";
import { Provider } from "react-redux";
import { store } from "./feature/store";
import { ToastContainer } from "react-toastify";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeCustomizer>
      <Provider store={store}>
        <RouterProvider router={routes} />
      </Provider>
    </ThemeCustomizer>
    <ToastContainer />
  </StrictMode>
);
