import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [role, setRole] = useState("user");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (formData.name.length < 3 || formData.name.length > 60)
      newErrors.name = "Name must be 3-60 characters";

    if (formData.address.length > 400)
      newErrors.address = "Address max 400 characters";

    const passwordRegex =
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/;
    if (!passwordRegex.test(formData.password))
      newErrors.password =
        "Password must be 8-16 chars, 1 uppercase, 1 special char";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) newErrors.email = "Invalid email";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:4000/api/users/register", {
        ...formData,
        role,
      });
      setMessage(res.data.message);
      setTimeout(() => navigate("/login"), 1500);
    } catch (err) {
      setMessage(err.response?.data?.message || "Error occurred");
    }
  };

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Left */}
      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-purple-900 to-black items-center justify-center p-10">
        <div>
          <h1 className="text-5xl font-extrabold mb-4 text-purple-300">
            Join Us!
          </h1>
          <p className="text-lg text-gray-300">
            Create an account to start rating and exploring stores.
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex w-full md:w-1/2 items-center justify-center bg-black">
        <div className="w-full max-w-md p-8 bg-gray-900 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold mb-6 text-purple-400">Sign Up</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            {["name", "email", "address", "password"].map((field) => (
              <div key={field}>
                <input
                  type={field === "password" ? "password" : "text"}
                  name={field}
                  placeholder={
                    field.charAt(0).toUpperCase() + field.slice(1)
                  }
                  value={formData[field]}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-lg bg-gray-800 text-white border focus:ring-2 ${
                    errors[field]
                      ? "focus:ring-red-500 border-red-500"
                      : "focus:ring-purple-500 border-gray-700"
                  }`}
                  required={field !== "address"}
                />
                {errors[field] && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors[field]}
                  </p>
                )}
              </div>
            ))}

            <div>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:ring-2 focus:ring-purple-500"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
                <option value="storeOwner">Store Owner</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 hover:scale-105 transition"
            >
              Sign Up
            </button>
          </form>

          {message && (
            <p className="text-green-400 text-center mt-3">{message}</p>
          )}

          <p className="mt-6 text-center text-sm text-gray-400">
            Already have an account?{" "}
            <a
              href="/login"
              className="text-purple-400 font-medium hover:underline"
            >
              Sign In
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
