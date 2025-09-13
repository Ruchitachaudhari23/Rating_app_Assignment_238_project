import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const newErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) newErrors.email = "Email required";
    else if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email";

    if (!formData.password) newErrors.password = "Password required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:4000/api/users/login", {
        ...formData,
        role,
      });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      localStorage.setItem("name", res.data.name);

      // Redirect based on role
      if (res.data.role === "admin") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "storeOwner") {
        navigate("/owner/dashboard");
      } else {
        navigate("/user/home");
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Left side */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-800 to-black items-center justify-center p-12">
        <div className="animate-fadeIn">
          <h1 className="text-5xl font-extrabold mb-4">Welcome Back!</h1>
          <p className="text-lg text-gray-300">
            Sign in to access your account and start rating.
          </p>
        </div>
      </div>

      {/* Right side */}
      <div className="flex flex-col w-full md:w-1/2 items-center justify-center p-8 bg-black">
        <div className="w-full max-w-md">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">Sign In</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-lg bg-gray-900 text-white border focus:outline-none focus:ring-2 ${
                errors.email
                  ? "focus:ring-red-500 border-red-500"
                  : "focus:ring-purple-500 border-gray-700"
              }`}
            />
            {errors.email && (
              <p className="text-red-400 text-sm">{errors.email}</p>
            )}

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={`w-full px-4 py-2 rounded-lg bg-gray-900 text-white border focus:outline-none focus:ring-2 ${
                errors.password
                  ? "focus:ring-red-500 border-red-500"
                  : "focus:ring-purple-500 border-gray-700"
              }`}
            />
            {errors.password && (
              <p className="text-red-400 text-sm">{errors.password}</p>
            )}

            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2 bg-gray-900 text-white border border-gray-700 rounded-lg focus:ring-2 focus:ring-purple-500"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="storeOwner">Store Owner</option>
            </select>

            <button
              type="submit"
              className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 hover:scale-105 transition"
            >
              Sign In
            </button>
            {message && (
              <p className="text-red-400 text-center mt-2">{message}</p>
            )}
          </form>

          <p className="mt-6 text-center text-sm text-gray-400">
            New here?{" "}
            <Link
              to="/signup"
              className="text-purple-400 font-semibold hover:underline"
            >
              Create an Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}



