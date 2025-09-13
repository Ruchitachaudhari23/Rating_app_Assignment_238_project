import { NavLink } from "react-router-dom";

export default function NavbarUser() {
  const linkClass = ({ isActive }) =>
    `px-4 py-2 rounded-lg transition ${
      isActive
        ? "bg-purple-600 text-white font-bold shadow-md"
        : "text-white hover:bg-purple-700 hover:text-purple-200"
    }`;

  return (
    <nav className="bg-gradient-to-r from-black via-purple-900 to-black shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">
        <h1 className="text-2xl font-extrabold text-purple-300">⭐ RatingApp</h1>
        <div className="flex gap-4">
          <NavLink to="/user/home" className={linkClass}>Home</NavLink>
          <NavLink to="/user/stores" className={linkClass}>Stores</NavLink>
          <NavLink to="/user/ratings" className={linkClass}>Rating</NavLink>
          <NavLink to="/user/account" className={linkClass}>User Account</NavLink>
          <NavLink to="/user/logout" className={linkClass}>Log Out</NavLink>
        </div>
      </div>
    </nav>
  );
}


