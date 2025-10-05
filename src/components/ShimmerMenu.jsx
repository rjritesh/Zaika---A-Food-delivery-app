

const ShimmerMenu = () => {
  return (
    <div className="bg-zinc-900 min-h-screen pt-20 px-4 md:px-10 text-gray-200">
      {/* Shimmer Restaurant Header */}
      <div className="max-w-4xl mx-auto bg-zinc-800 rounded-xl p-10 mb-8 animate-pulse shadow-sm">
        <div className="h-8 w-3/4 bg-zinc-700 rounded mb-2"></div>
        <div className="h-6 w-1/2 bg-zinc-700 rounded mb-1"></div>
        <div className="h-6 w-1/4 bg-zinc-700 rounded"></div>
      </div>

      {/* Shimmer Menu Items */}
      <div className="max-w-4xl mx-auto flex flex-col gap-6">
        {Array(6).fill("").map((_, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row gap-4 bg-zinc-800 rounded-xl overflow-hidden shadow-sm animate-pulse"
          >
            {/* Image Shimmer */}
            <div className="w-full md:w-36 h-28 bg-zinc-700 rounded-t-xl md:rounded-l-xl md:rounded-t-none"></div>

            {/* Text Shimmer */}
            <div className="flex-1 p-4 space-y-2">
              <div className="w-3/4 h-4 bg-zinc-600 rounded"></div>
              <div className="w-1/2 h-4 bg-zinc-600 rounded"></div>
              <div className="w-1/4 h-4 bg-zinc-600 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShimmerMenu;
