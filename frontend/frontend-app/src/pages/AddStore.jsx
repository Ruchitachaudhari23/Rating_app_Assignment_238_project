import Sidebar from "../components/Sidebar";
import StoreForm from "../components/StoreForm";
import axios from "axios";
import { useState } from "react";

export default function AddStore() {
  const [message, setMessage] = useState("");

  const handleAddStore = async (data) => {
    try {
      const res = await axios.post("http://localhost:4000/api/stores", data);
      setMessage("✅ Store added successfully!");
      console.log("Store Response:", res.data);
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to add store. Try again!");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-6 flex-1 min-h-screen bg-gradient-to-br from-purple-900 to-black text-white">
        <StoreForm onSubmit={handleAddStore} />
        {message && (
          <p className="mt-4 text-center font-semibold text-purple-300">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}







