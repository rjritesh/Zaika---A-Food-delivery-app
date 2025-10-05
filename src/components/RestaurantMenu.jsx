import { RESTAURANT_MENU_IMG } from "../utils/constant";
import Header from "./Header";
import ShimmerMenu from "../components/ShimmerMenu"
import { useParams } from "react-router-dom";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice"

const RestaurantMenu = () => {
  const { resId } = useParams();
  const { resInfo, menu } = useRestaurantMenu(resId);
  const [openIndex, setOpenIndex] = useState(1); // 👈 keeps track of open accordion
  const dispatch = useDispatch()

  if (!resInfo) return <ShimmerMenu />;

  return (
    <div className="bg-zinc-900 min-h-screen p-4 md:p-10 text-gray-200">
      <Header />

      {/* Restaurant Info */}
      <div className="bg-zinc-800 shadow-md rounded-xl p-6 my-6 md:my-10 max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-1 text-white">{resInfo?.name}</h2>
        <p className="mb-1 text-gray-300">{resInfo?.cuisines?.join(", ")}</p>
        <p className="text-sm mb-1 text-gray-400">
          ⭐ {resInfo?.avgRating} • {resInfo?.costForTwoMessage}
        </p>
        <p className="text-sm text-gray-500">{resInfo?.locality}</p>
      </div>

      {/* Menu Categories with Accordion */}
      <div className="flex flex-col gap-4 max-w-4xl mx-auto">
        {menu.map((category, index) => {
          const items = category?.card?.card?.itemCards;
          const title = category?.card?.card?.title;
          if (!items || !title) return null;

          const isOpen = openIndex === index; // 👈 check if this category is open

          return (
            <div
              key={index}
              className="border border-zinc-800 rounded-lg bg-zinc-900 overflow-hidden"
            >
              {/* Accordion Header */}
              <button
                className="w-full flex justify-between items-center px-4 py-3 text-left font-bold text-white text-lg focus:outline-none cursor-pointer"
                onClick={() => setOpenIndex(isOpen ? null : index)} // toggle
              >
                <span>
                  {title} ({items.length})
                </span>
                <span className="text-xl">{isOpen ? <ChevronUp /> : <ChevronDown />}</span>
              </button>

              {/* Accordion Body */}
              {isOpen && (
                <div className="p-4 flex flex-col gap-5 bg-zinc-800">
                  {items.map((item, i) => {
                    const info = item?.card?.info;
                    if (!info) return null;

                    return (
                      <div
                        key={i}
                        className="bg-zinc-900 p-4 rounded-lg flex gap-4 items-start 
                        hover:scale-101 transform transition duration-200 cursor-pointer"
                      >
                        {info.imageId && (
                          <img
                            src={RESTAURANT_MENU_IMG + info.imageId}
                            alt={info.name}
                            className="w-36 h-28 object-cover rounded-md flex-shrink-0"
                          />
                        )}

                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="text-lg font-semibold text-white">
                              {info.name} - ₹
                              {(info.price ?? info.defaultPrice ?? 0) / 100}
                            </h4>
                            {info.description && (
                              <p className="text-sm text-gray-300 mt-1">{info.description}</p>
                            )}
                          </div>
                          <div className="mt-4">
                            <button className="px-4 py-1 bg-zinc-900 border border-orange-500 text-orange-500 rounded-md text-sm font-semibold hover:bg-orange-500 hover:text-white transition cursor-pointer" onClick={() => dispatch(addItem(info))}>
                              ADD +
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RestaurantMenu;
