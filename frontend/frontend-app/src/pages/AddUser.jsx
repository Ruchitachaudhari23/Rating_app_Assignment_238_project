import Sidebar from "../components/Sidebar";
import UserForm from "../components/UserForm";
import axios from "axios";
import { useState } from "react";

export default function AddUser() {
  const [message, setMessage] = useState("");

  const handleAddUser = async (data) => {
    try {
      const res = await axios.post("http://localhost:4000/api/users", data);
      setMessage("✅ User added successfully!");
      console.log("User Response:", res.data);
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add user. Try again!");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 flex-1 min-h-screen bg-gradient-to-br from-purple-900 to-black text-white">
        <UserForm onSubmit={handleAddUser} />
        {message && (
          <p className="mt-4 text-center font-semibold text-purple-300">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}



