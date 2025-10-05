import { RESTAURANT_IMG } from "../utils/constant";

const Card = ({ resData }) => {
  const {
    name,
    avgRating,
    totalRatingsString,
    cloudinaryImageId,
    cuisines,
    sla,
    costForTwo,
    locality,
    aggregatedDiscountInfoV3,
  } = resData;

  return (
    <div className=" rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-300 w-72 mb-10 cursor-pointer">
      {/* Image */}
      <div className="relative">
        <img
          src={RESTAURANT_IMG + cloudinaryImageId}
          alt={name}
          className="w-full h-45 object-cover rounded-t-2xl rounded-b-2xl" // added bottom radius
        />

        {/* Discount Badge */}
        {aggregatedDiscountInfoV3?.header && (
          <span className="absolute bottom-2 left-2 bg-red-600 text-white text-sm font-semibold px-3 py-1 rounded-md shadow-md">
            {aggregatedDiscountInfoV3.header}{" "}
            {aggregatedDiscountInfoV3.subHeader || ""}
          </span>
        )}
      </div>

      {/* Restaurant Info */}
      <div className="p-4">
        <h2 className="text-lg font-bold text-white mb-1 truncate">{name}</h2>

        <div className="flex items-center text-gray-300 text-sm mb-2 space-x-3">
          <span>⭐ {avgRating} ({totalRatingsString})</span>
          <span>•</span>
          <span>{sla?.slaString}</span>
        </div>

        <p className="text-gray-400 text-sm truncate mb-2">
          {cuisines?.join(", ")}
        </p>

        <div className="flex justify-between text-sm text-gray-400">
          <span>{costForTwo}</span>
          <span>{locality}</span>
        </div>
      </div>
    </div>
  );
};

// Card.jsx
export const vegLabel = (Card) => {
  return (props) => {

    return (
      <div className="relative w-70 max-w-[90vw] rounded-xl hover:-translate-y-1 transition-all duration-200 cursor-pointe">
        {/* Veg Label */}
        <div className="absolute top-2 left-2 z-10 inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold text-green-800 bg-green-100 rounded-full shadow-sm">
          <span className=" w-2 h-2 rounded-full bg-green-500 "></span>
          Veg
        </div>

        {/* Card content */}
        <Card {...props} />
      </div>

    );
  };
};


export default Card;
