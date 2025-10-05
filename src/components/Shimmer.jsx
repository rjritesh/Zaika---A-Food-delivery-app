const Shimmer = ({ count =  4}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-20 mt-10">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="bg-zinc-800 rounded-xl overflow-hidden shadow-2xl animate-pulse w-full"
        >
          {/* Image Placeholder */}
          <div className="relative h-48 bg-zinc-700">
          </div>

          {/* Info Placeholder */}
          <div className="p-4 space-y-3">
            <div className="h-5 bg-zinc-700 rounded w-3/4"></div> {/* Name */}
            <div className="h-4 bg-zinc-700 rounded w-1/2"></div> {/* Cuisines */}
            <div className="flex justify-between space-x-2">
              <div className="h-4 bg-zinc-700 rounded w-1/4"></div> {/* SLA */}
              <div className="h-4 bg-zinc-700 rounded w-1/4"></div> {/* Cost */}
            </div>
            <div className="h-4 bg-zinc-700 rounded w-1/3"></div> {/* Discount */}
            <div className="h-3 bg-zinc-700 rounded w-1/2"></div> {/* Total Ratings */}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
