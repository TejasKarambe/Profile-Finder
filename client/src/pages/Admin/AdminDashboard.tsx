import { NavLink, Outlet } from "react-router";
import { logoutAdmin } from "../../utils/auth";
import { useNavigate } from "react-router";

const AdminDashboard = () => {
  const navigate = useNavigate();

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    isActive
      ? "block px-4 py-2 bg-gray-900 text-white rounded"
      : "block px-4 py-2 text-gray-700 hover:bg-gray-200 rounded";

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r p-4">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>

        <nav className="space-y-2">
          <NavLink to="/admin" end className={linkClass}>
            Dashboard
          </NavLink>

          <NavLink to="/admin/profiles/add" className={linkClass}>
            Add Profile
          </NavLink>

          <NavLink to="/admin/profiles" className={linkClass}>
            Manage Profiles
          </NavLink>
        </nav>

        <button
          onClick={() => {
            logoutAdmin();
            navigate("/admin/login");
          }}
          className="mt-8 w-full text-red-600 border border-red-600 py-2 rounded hover:bg-red-50"
        >
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminDashboard;
