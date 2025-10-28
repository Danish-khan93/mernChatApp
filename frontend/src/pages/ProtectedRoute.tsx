import type { FC, ReactNode } from "react";
import { getItemFromLocal } from "../utilies/localstorageFunction";
import { Navigate, Outlet } from "react-router-dom";

type Props = {
  children: ReactNode;
};

const ProtectedRoute: FC<Props> = ({ children }) => {
  const accessToken = getItemFromLocal("accessToken");

  if (!accessToken) {
    return <Navigate to="/login" replace />;
  } else {
    {
      return <>{children}</>;
    }
    <Outlet />;
  }
};

export default ProtectedRoute;
