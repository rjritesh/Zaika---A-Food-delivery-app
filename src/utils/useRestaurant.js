import { useEffect, useState } from "react";
import { RESTAURANT_API } from "./constant";

const useRestaurant = () => {
  const [listOfRestaurants, setlistOfRestaurants] = useState([]);
  const [allRestaurants, setAllRestaurants] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(RESTAURANT_API);
    const json = await data.json();
    let restaurants;

    for (let i = 0; i < json.data.cards.length; i++) {
      const card = json.data.cards[i];
      if (card?.card?.card?.gridElements?.infoWithStyle?.restaurants) {
        restaurants = card.card.card.gridElements.infoWithStyle.restaurants;
        break;
      }
    }
    setlistOfRestaurants(restaurants);
    setAllRestaurants(restaurants);
  };

  return { listOfRestaurants, allRestaurants, setlistOfRestaurants };
};
export default useRestaurant;
