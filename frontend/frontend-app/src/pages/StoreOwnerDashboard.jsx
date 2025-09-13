import { useState } from "react";
import { FaUsers, FaStar, FaUserCog, FaSignOutAlt } from "react-icons/fa";
import OwnerUsers from "./OwnerUsers";
import OwnerRatings from "./OwnerRatings";
import OwnerAccount from "./OwnerAccount";

export default function StoreOwnerDashboard() {
  const [activePage, setActivePage] = useState("users");

  const handleLogout = () => {
    localStorage.removeItem("token"); // clear session/token
    window.location.href = "/login"; // redirect to login
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-r from-black via-purple-900 to-black text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-black/90 border-r border-purple-700 flex flex-col">
        <div className="p-4 text-2xl font-bold text-center border-b border-purple-700">
          🟣 Store Owner
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActivePage("users")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              activePage === "users"
                ? "bg-purple-700 text-white"
                : "hover:bg-purple-800 text-gray-300"
            }`}
          >
            <FaUsers /> View Users
          </button>
          <button
            onClick={() => setActivePage("ratings")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              activePage === "ratings"
                ? "bg-purple-700 text-white"
                : "hover:bg-purple-800 text-gray-300"
            }`}
          >
            <FaStar /> Ratings
          </button>
          <button
            onClick={() => setActivePage("account")}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition ${
              activePage === "account"
                ? "bg-purple-700 text-white"
                : "hover:bg-purple-800 text-gray-300"
            }`}
          >
            <FaUserCog /> Account
          </button>
        </nav>
        <div className="p-4 border-t border-purple-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 px-3 py-2 rounded-lg font-semibold"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {activePage === "users" && <OwnerUsers />}
        {activePage === "ratings" && <OwnerRatings />}
        {activePage === "account" && <OwnerAccount />}
      </main>
    </div>
  );
}

