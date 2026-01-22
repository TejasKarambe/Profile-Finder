import { Routes, Route } from "react-router";

// Public pages
import Home from "../pages/Home";
import ProfilesPage from "../pages/ProfilesPage";
import MapPage from "../pages/MapPage";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";

// Admin auth
import AdminLogin from "../pages/Admin/AdminLogin";
import AdminRoute from "./AdminRoute";

// Admin layout + pages
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminHome from "../pages/Admin/AdminHome";
import AddProfile from "../pages/Admin/AddProfile";
import ManageProfiles from "../pages/Admin/ManageProfiles";
import EditProfile from "../pages/Admin/EditProfile";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Home />} />
      <Route path="/profiles" element={<ProfilesPage />} />
      <Route path="/map" element={<MapPage />} />
      <Route path="/contact" element={<Contact />} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Admin Protected Layout */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        }
      >
        <Route index element={<AdminHome />} />
        <Route path="profiles/add" element={<AddProfile />} />
        <Route path="profiles" element={<ManageProfiles />} />
        <Route path="profiles/edit/:id" element={<EditProfile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
