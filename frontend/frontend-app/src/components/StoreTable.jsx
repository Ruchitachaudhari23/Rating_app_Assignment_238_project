import { useState } from "react";

export default function StoreTable({ stores }) {
  const [filter, setFilter] = useState("");

  const filtered = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(filter.toLowerCase()) ||
      s.email.toLowerCase().includes(filter.toLowerCase()) ||
      s.address.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="bg-black/80 p-6 rounded-md max-w-5xl mx-auto shadow-lg">
      <h2 className="text-2xl font-bold text-purple-400 mb-4">Stores</h2>

      <input
        type="text"
        placeholder="Filter..."
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full p-2 mb-4 rounded border border-purple-600 bg-black text-white focus:ring-2 focus:ring-purple-500 focus:outline-none"
      />

      <table className="w-full text-left text-white border-collapse">
        <thead>
          <tr className="border-b border-purple-600">
            {["Name", "Email", "Address", "Rating"].map((h) => (
              <th key={h} className="p-2">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtered.map((store, i) => (
            <tr
              key={i}
              className="border-b border-purple-600 hover:bg-purple-800/50 transition-all duration-200"
            >
              <td className="p-2">{store.name}</td>
              <td className="p-2">{store.email}</td>
              <td className="p-2">{store.address}</td>
              <td className="p-2">{store.rating}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

