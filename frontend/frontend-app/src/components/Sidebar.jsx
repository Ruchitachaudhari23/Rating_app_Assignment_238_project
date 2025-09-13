import { Link, useLocation, useNavigate } from "react-router-dom";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const links = [
    { name: "Dashboard", path: "/admin/dashboard" },
    { name: "Add User", path: "/admin/add-user" },
    { name: "Add Store", path: "/admin/add-store" },
    { name: "View Users", path: "/admin/users" },
    { name: "View Stores", path: "/admin/stores" },
  ];

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-black via-purple-900 to-black text-white flex flex-col p-6 fixed shadow-lg">
      <h1 className="text-2xl font-bold mb-8 text-purple-400 text-center">Admin Panel</h1>
      <nav className="flex flex-col gap-3 flex-1">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              location.pathname === link.path
                ? "bg-purple-600 shadow-lg"
                : "hover:bg-purple-700/80 hover:scale-105"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </nav>
      <button
        onClick={handleLogout}
        className="mt-auto px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg font-semibold shadow"
      >
        Logout
      </button>
    </div>
  );
}





