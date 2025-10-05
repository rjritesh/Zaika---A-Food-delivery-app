import { useEffect, useState } from "react";
import { RESTAURENT_MENU } from "./constant";
const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    fetchMenu();
  }, []);

  const fetchMenu = async () => {
    const data = await fetch(RESTAURENT_MENU + resId);
    const json = await data.json();
    console.log(json);

    const restaurantCard = json?.data?.cards?.find(
      (card) => card?.card?.card?.info?.name
    );
    setResInfo(restaurantCard?.card?.card?.info);

    const regularCards = json?.data?.cards?.find((card) => card?.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards;

    const categories = regularCards?.filter(
      (card) => card?.card?.card?.itemCards
    );

    setMenu(categories || []);
  };

  return { resInfo, menu };
};

export default useRestaurantMenu;
