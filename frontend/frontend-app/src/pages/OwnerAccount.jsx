import { useState } from "react";

export default function OwnerAccount() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleUpdate = (e) => {
    e.preventDefault();
    alert("Account updated successfully ✅");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-purple-400 mb-4">
        Update Account
      </h2>
      <form
        onSubmit={handleUpdate}
        className="bg-black/70 border border-purple-700 rounded-lg p-6 space-y-4"
      >
        <div>
          <label className="block text-sm text-gray-300 font-medium">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full bg-purple-950/50 border border-purple-700 rounded-lg p-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter full name"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full bg-purple-950/50 border border-purple-700 rounded-lg p-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter email"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 font-medium">
            Address
          </label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            className="w-full bg-purple-950/50 border border-purple-700 rounded-lg p-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter address"
          />
        </div>
        <div>
          <label className="block text-sm text-gray-300 font-medium">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full bg-purple-950/50 border border-purple-700 rounded-lg p-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Enter new password"
          />
        </div>
        <button
          type="submit"
          className="bg-purple-700 hover:bg-purple-800 text-white px-4 py-2 rounded-lg font-semibold w-full"
        >
          Update
        </button>
      </form>
    </div>
  );
}

