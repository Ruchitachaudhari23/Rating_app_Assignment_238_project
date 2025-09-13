import { useState, useEffect } from "react";
import axios from "axios";

export default function StoresUser() {
  const [stores, setStores] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    axios.get("http://localhost:4000/api/stores").then((res) => {
      setStores(res.data.stores || []);
    });
  }, []);

  const filtered = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.address.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="p-6 bg-black min-h-screen text-white">
      <h2 className="text-3xl font-bold text-purple-400 mb-4">Stores</h2>
      <input
        type="text"
        placeholder="🔍 Search stores..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border border-purple-600 bg-black text-white rounded-lg px-3 py-2 w-full mb-6 focus:outline-purple-500"
      />
      <ul className="space-y-4">
        {filtered.map((s) => (
          <li
            key={s.id}
            className="p-5 bg-gradient-to-r from-purple-800 to-purple-900 rounded-lg shadow-md hover:scale-105 transition"
          >
            <h3 className="font-bold text-xl text-purple-200">{s.name}</h3>
            <p className="text-gray-300">{s.address}</p>
            <p className="text-yellow-400 font-semibold">⭐ {s.avgRating}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}


