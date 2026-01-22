import { NavLink, useNavigate } from "react-router";
import { logoutAdmin, isAdminAuthenticated } from "../../utils/auth";

const Navbar = () => {
  const navigate = useNavigate();
  const isAdmin = isAdminAuthenticated();

  return (
    <header className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <NavLink to="/" className="text-xl font-bold">
          ProfileFinder
        </NavLink>

        <nav className="space-x-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/profiles">Profiles</NavLink>
          <NavLink to="/map">Map</NavLink>
          <NavLink to="/contact">Contact</NavLink>

          {isAdmin ? (
            <>
              <NavLink to="/admin/profiles">Admin</NavLink>
              <button
                onClick={() => {
                  logoutAdmin();
                  navigate("/");
                }}
                className="ml-4 text-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/admin/login")}
              className="ml-4 px-4 py-2 bg-gray-900 text-white rounded"
            >
              Admin Login
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
