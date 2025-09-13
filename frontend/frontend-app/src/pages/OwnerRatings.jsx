export default function OwnerRatings() {
  const ratings = [4, 5, 3, 4, 5];
  const avg = ratings.reduce((a, b) => a + b, 0) / ratings.length;

  return (
    <div>
      <h2 className="text-2xl font-bold text-purple-400 mb-4">
        Store Ratings Overview
      </h2>
      <div className="bg-black/70 border border-purple-700 rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-gray-300">Average Rating</h3>
        <p className="text-4xl font-bold text-purple-400 mt-2">
          {avg.toFixed(1)} ⭐
        </p>
        <p className="text-gray-400 mt-2">
          Based on {ratings.length} user reviews
        </p>
      </div>
    </div>
  );
}

