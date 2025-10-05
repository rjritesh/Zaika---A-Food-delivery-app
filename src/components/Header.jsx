import { Search, ShoppingCart } from "lucide-react"; // ✅ added ShoppingCart
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = ({ value, onChange, onSearch }) => {
  const cartItems = useSelector((store) => store.cart.items);

  return (
    <header className="bg-zinc-800 shadow-md sticky top-0 z-50 rounded-full mb-5">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Brand */}
        <Link
          to="/home"
          className="text-3xl font-bold text-orange-500 hover:text-orange-600 transition"
        >
          Zaika
        </Link>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-zinc-900 rounded-full px-4 py-2 w-96 mx-6 shadow-inner">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search for restaurants or dishes..."
            className="bg-transparent text-white placeholder-gray-400 outline-none w-full"
          />
          <button
            className="text-gray-400 hover:text-orange-500 transition ml-2 cursor-pointer "
            onClick={onSearch}
          >
            <Search width={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex gap-8 text-zinc-300 font-semibold items-center">
          <Link to="/home" className="hover:text-orange-600 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-orange-600 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-orange-600 transition">
            Contact
          </Link>
          <Link to="/help" className="hover:text-orange-600 transition">
            Help
          </Link>

          {/* Cart with Icon + Badge */}
          <Link
            to="/cart"
            className="relative hover:text-orange-600 transition flex items-center"
          >
            <ShoppingCart size={22} />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-white text-xs px-2 py-0.5 rounded-full">
                {cartItems.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button className="text-gray-300 focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
