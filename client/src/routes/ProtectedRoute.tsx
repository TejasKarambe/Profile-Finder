import { NavLink } from "react-router";
import { isAuthenticated, isAdmin } from "../services/auth.service";
import type { JSX } from "react";

interface Props {
  children: JSX.Element;
  adminOnly?: boolean;
}

const ProtectedRoute = ({ children, adminOnly }: Props) => {
  if (!isAuthenticated()) {
    return <NavLink  to="/login" replace />;
  }

  if (adminOnly && !isAdmin()) {
    return <NavLink  to="/" replace />;
  }

  return children;
};

export default ProtectedRoute;
