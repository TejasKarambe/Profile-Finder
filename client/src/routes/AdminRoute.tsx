import { Navigate } from "react-router";
import { isAdminAuthenticated } from "../utils/auth";
import type { JSX } from "react";   

const AdminRoute = ({ children }: { children: JSX.Element }) => {
    if (!isAdminAuthenticated()) {
        return <Navigate to="/admin/login" replace />;
    }

    return children;
};

export default AdminRoute;
