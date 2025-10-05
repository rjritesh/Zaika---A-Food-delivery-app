
import { scroll_Menu } from "../utils/constant"
const HomepageScroll = () => {
  return (
    <div>
      <div className="px-20 mb-5 ">
        <div className="flex space-x-20 overflow-x-auto scrollbar-hide py-4 overflow-hidden px-10">
          {scroll_Menu.map((menu) => (
            <div
              key={menu.id}
              className="flex flex-col items-center min-w-[100px] cursor-pointer hover:scale-105 transition"
            >
              <div className="w-28 h-28 bg-zinc-800 rounded-full shadow-md overflow-hidden">
                <img
                  src={menu.img}
                  alt={menu.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-white text-sm mt-2">{menu.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default HomepageScroll