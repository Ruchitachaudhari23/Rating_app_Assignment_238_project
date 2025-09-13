import { useState, useEffect } from "react";
import axios from "axios";

export default function UserAccount() {
  const [form, setForm] = useState({ name: "", email: "", address: "", password: "" });

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/user/profile", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => setForm(res.data.user));
  }, []);

  const update = async () => {
    await axios.put("http://localhost:4000/api/user/update", form, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    alert("Account updated!");
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-black min-h-screen text-white">
      <h2 className="text-3xl font-bold text-purple-400 mb-6">User Account</h2>
      {["name", "email", "address", "password"].map((f) => (
        <input
          key={f}
          type={f === "password" ? "password" : "text"}
          placeholder={f}
          value={form[f] || ""}
          onChange={(e) => setForm({ ...form, [f]: e.target.value })}
          className="border border-purple-600 bg-black text-white rounded-lg px-3 py-2 w-full mb-4 focus:outline-purple-500"
        />
      ))}
      <button
        onClick={update}
        className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700"
      >
        Update
      </button>
    </div>
  );
}


