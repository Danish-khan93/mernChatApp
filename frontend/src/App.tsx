import { createBrowserRouter } from "react-router-dom";
import SignUp from "./pages/SignUp";
import Login from "./pages/Login";
import WhiteLabeling from "./pages/WhiteLabeling";
import Home from "./pages/Home";
import Testing from "./pages/Testing";
import { data } from "./typesAndInitValues/content";
import ProtectedRoute from "./pages/ProtectedRoute";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <SignUp />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/white-label",
    element: <WhiteLabeling />,
  },
  {
    path: "/home",
    element: 
    <ProtectedRoute>
      <Home />
    </ProtectedRoute>

  },
  {
    path: "/test",
    element: <Testing data={data}/>,
  },
]);
