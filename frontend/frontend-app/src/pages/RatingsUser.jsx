import { useState, useEffect } from "react";
import axios from "axios";

export default function RatingsUser() {
  const [ratings, setRatings] = useState([]);
  const [form, setForm] = useState({ storeId: "", rating: 1 });

  useEffect(() => {
    axios
      .get("http://localhost:4000/api/user/ratings", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => setRatings(res.data || []));
  }, []);

  const submit = async () => {
    await axios.post(
      "http://localhost:4000/api/ratings",
      form,
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    alert("Rating submitted/updated!");
  };

  return (
    <div className="p-6 bg-black min-h-screen text-white">
      <h2 className="text-3xl font-bold text-purple-400 mb-6">My Ratings</h2>
      <ul className="space-y-4 mb-6">
        {ratings.map((r) => (
          <li
            key={r.id}
            className="p-4 bg-gradient-to-r from-purple-800 to-purple-900 rounded-lg shadow"
          >
            <h3 className="font-bold text-purple-200">{r.storeName}</h3>
            <p>Your Rating: {r.rating} ⭐</p>
          </li>
        ))}
      </ul>

      <div className="p-5 bg-purple-900/50 rounded-lg shadow">
        <h3 className="font-semibold text-purple-300 mb-3">
          Submit / Update Rating
        </h3>
        <input
          type="text"
          placeholder="Store ID"
          value={form.storeId}
          onChange={(e) => setForm({ ...form, storeId: e.target.value })}
          className="border border-purple-600 bg-black text-white rounded px-3 py-2 mr-2"
        />
        <input
          type="number"
          min="1"
          max="5"
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
          className="border border-purple-600 bg-black text-white rounded px-3 py-2 mr-2"
        />
        <button
          onClick={submit}
          className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700"
        >
          Submit
        </button>
      </div>
    </div>
  );
}


