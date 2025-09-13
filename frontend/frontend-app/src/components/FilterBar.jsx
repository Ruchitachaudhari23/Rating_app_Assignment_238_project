export default function FilterBar({ onSearch }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <input
        type="text"
        placeholder="Search..."
        className="border p-2 rounded w-1/3"
        onChange={(e) => onSearch(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Filter</button>
    </div>
  );
}
