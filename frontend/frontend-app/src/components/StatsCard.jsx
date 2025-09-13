export default function StatsCard({ title, value }) {
  return (
    <div className="p-6 rounded-lg shadow-lg text-white bg-gradient-to-br from-purple-700 to-black border border-purple-600 transform hover:scale-105 transition-all duration-300">
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}

