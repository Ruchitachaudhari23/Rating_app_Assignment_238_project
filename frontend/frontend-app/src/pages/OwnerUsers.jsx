export default function OwnerUsers() {
  const users = [
    { id: 1, name: "Ravi Kumar", rating: 4, feedback: "Good service!" },
    { id: 2, name: "Neha Sharma", rating: 5, feedback: "Excellent!" },
    { id: 3, name: "Amit Verma", rating: 3, feedback: "Average experience" },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold text-purple-400 mb-4">
        Users Who Rated Your Store
      </h2>
      <table className="w-full bg-black/70 border border-purple-700 rounded-lg overflow-hidden">
        <thead className="bg-purple-800 text-white">
          <tr>
            <th className="p-3 text-left">User Name</th>
            <th className="p-3 text-left">Rating</th>
            <th className="p-3 text-left">Feedback</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr
              key={u.id}
              className="border-b border-purple-700 hover:bg-purple-900/60"
            >
              <td className="p-3">{u.name}</td>
              <td className="p-3">{u.rating} ⭐</td>
              <td className="p-3 text-gray-300">{u.feedback}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

