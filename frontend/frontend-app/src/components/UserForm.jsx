import { useState } from "react";

export default function UserForm({ onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", password: "", address: "", role: "user" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm({ name: "", email: "", password: "", address: "", role: "user" });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-black/80 p-6 rounded-md space-y-4 shadow-lg">
      <h2 className="text-2xl font-bold text-purple-400 mb-4 text-center">Add User</h2>

      {["name", "email", "password", "address"].map((f) => (
        <input
          key={f}
          type={f === "password" ? "password" : "text"}
          name={f}
          placeholder={f.charAt(0).toUpperCase() + f.slice(1)}
          value={form[f]}
          onChange={handleChange}
          className="w-full p-2 rounded border border-purple-600 bg-black text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
          required={f !== "address"}
        />
      ))}

      <select
        name="role"
        value={form.role}
        onChange={handleChange}
        className="w-full p-2 rounded border border-purple-600 bg-black text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
      >
        <option value="user">User</option>
        <option value="admin">Admin</option>
        <option value="storeOwner">Store Owner</option>
      </select>

      <button
        type="submit"
        className="w-full py-2 bg-purple-600 hover:bg-purple-700 rounded text-white font-semibold shadow-lg transition-all duration-200"
      >
        Add User
      </button>
    </form>
  );
}

