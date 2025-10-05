import Header from "./Header";
import Card, { vegLabel } from "./Card";
import { useState } from "react";
import Shimmer from "../components/Shimmer"
import { Link } from "react-router-dom";
import HomepageScroll from "./HomepageScroll";
import useRestaurant from "../utils/useRestaurant";


const HomePage = () => {
  const [searchText, setSearchText] = useState("")
  const { listOfRestaurants, allRestaurants, setlistOfRestaurants } = useRestaurant();
  console.log(listOfRestaurants);
  const CardWithVegLabel = vegLabel(Card);

  const handleSearch = () => {
    const filtered = allRestaurants.filter((res) =>
      res?.info?.cuisines?.join(",").toLowerCase().includes(searchText.toLowerCase())
    );

    setlistOfRestaurants(filtered)

  };


  return (
    <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-zinc-900 min-h-screen p-10 ">
    
        <Header value={searchText} onChange={setSearchText} onSearch={handleSearch} />



      {/* Section Header with Button */}
      <div className="flex flex-col md:flex-row justify-between items-center px-20 mt-5 mb-6">
        <h2 className="text-lg font-bold text-white mb-4 md:mb-0">
          What's on your mind ?
        </h2>
        <button
          className="bg-gradient-to-r from-red-500 to-orange-500 text-white font-semibold px-4 text-sm py-2 rounded-full shadow-lg hover:scale-105 hover:shadow-xl transition-transform duration-300 cursor-pointer"
          onClick={() => {
            setlistOfRestaurants(
              allRestaurants.filter((res) => res?.info?.avgRating >= 4.5)
            );
          }}
        >
          Top Rated
        </button>
      </div>


      {/* Horizontal Scroll Categories */}
      <HomepageScroll></HomepageScroll>
      <hr className="text-zinc-700 mx-15" />

      {listOfRestaurants.length === 0 ? <Shimmer></Shimmer> : <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-20 mt-10">
        {listOfRestaurants.map((restaurant) =>
          restaurant?.info ? (
            <Link to={`/restaurants/${restaurant.info.id}`} key={restaurant.info.id}>
              {restaurant.info.veg ? <CardWithVegLabel resData={restaurant.info}></CardWithVegLabel> : <Card resData={restaurant?.info}></Card>}
              {/* {restaurent.info.veg ? <RestaurentCardWithPromoted resData={restaurent} /> : <Card resData={restaurent} />} */}
            </Link>
          ) : null
        )}


      </div>}
    </div>
  );
};

export default HomePage;
