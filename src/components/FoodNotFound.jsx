import { Link } from "react-router-dom";
import { Utensils, Pizza, Frown } from "lucide-react";

const FoodNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-zinc-900 via-orange-900 to-zinc-900 text-white p-8 text-center">
      
      {/* Funny Icon */}
      <div className="relative">
        <Pizza className="w-24 h-24 text-orange-400 animate-bounce" />
        <Utensils className="w-12 h-12 text-red-400 absolute -top-4 -right-6 animate-spin-slow" />
      </div>

      {/* Title */}
      <h1 className="text-5xl font-extrabold mt-6">
        Oops! 🍕 Food Not Found
      </h1>

      {/* Subtitle with Humor */}
      <p className="text-gray-300 text-lg mt-4 max-w-lg">
        Looks like this dish took a vacation... or maybe it’s still stuck in traffic 🚗🍔.  
        Don’t worry, we’ll get you something tastier!
      </p>

      {/* Sad Face */}
      <Frown className="w-14 h-14 text-gray-400 mt-6 animate-pulse" />

      {/* Button to go back */}
      <Link
        to="/"
        className="mt-8 px-6 py-3 rounded-full bg-gradient-to-r from-red-500 to-orange-500 font-semibold text-white shadow-lg hover:scale-110 transition-transform"
      >
        🍴 Take Me Home
      </Link>
    </div>
  );
};

export default FoodNotFound;
