import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../utils/cartSlice";
import Header from "./Header";
import { useState } from "react";
import { ShoppingCartIcon } from "lucide-react";

const CartPage = () => {
  const [showModal, setShowModal] = useState(false)
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price || item.defaultPrice) / 100,
    0
  );

  return (
    <div className="bg-zinc-900 min-h-screen p-10">
      <Header></Header>
      <h1 className="text-5xl font-bold text-orange-500 text-center mb-10">
        Your Cart
      </h1>

      {cartItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-center text-gray-300">
          <ShoppingCartIcon className="w-26 h-26 text-gray-500 mb-4 animate-bounce" />

          <h2 className="text-3xl font-bold mb-2">Oops! Your cart is empty</h2>
          <p className="text-gray-400 text-3xl">
            Your taste buds are missing out 🍴 <br /> Add some delicious food now!
          </p>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto md:flex md:gap-8 items-start">
          {/* Left Column: Cart Items */}
          <div className="flex-1 flex flex-col gap-6">
            {cartItems.map((item, index) => (
              <div
                key={index}
                className="bg-zinc-800 p-4 rounded-xl shadow-lg flex items-center gap-4 hover:shadow-xl transition"
              >
                {item.imageId && (
                  <img
                    src={
                      "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_300,c_fit/" +
                      item.imageId
                    }
                    alt={item.name}
                    className="w-28 h-24 object-cover rounded-lg"
                  />
                )}
                <div className="flex-1 flex flex-col justify-between">
                  <h4 className="font-semibold text-white text-lg">{item.name}</h4>
                  <p className="text-gray-300 mt-1">
                    ₹{(item.price || item.defaultPrice) / 100}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Order Summary */}
          <div className="mt-8 md:mt-0 md:w-80 flex-shrink-0 bg-zinc-800 p-6 rounded-xl shadow-lg">
            <div className="flex flex-col gap-6">
              <h2 className="text-2xl font-bold text-white mb-4">Order Summary</h2>

              <div className="flex justify-between text-gray-300">
                <span>Total Items:</span>
                <span className="font-semibold text-white">{cartItems.length}</span>
              </div>

              <div className="flex justify-between text-gray-300 text-lg">
                <span>Total Price:</span>
                <span className="font-bold text-orange-500 text-xl">
                  ₹{totalPrice.toFixed(2)}
                </span>
              </div>

              {/* Buttons stacked under summary */}
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => dispatch(clearCart())}
                  className="w-full px-6 py-2 bg-red-500 text-white rounded-full font-semibold hover:bg-orange-600 transition cursor-pointer"
                >
                  Clear Cart
                </button>
                <button
                  className="w-full px-6 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition cursor-pointer" onClick={() => {
                    setShowModal(true)
                  }}
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>

      )}

      {showModal && (
        <div className="fixed inset-0 bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-zinc-900 p-6 rounded-xl shadow-lg w-80 text-center">
            <h2 className="text-2xl font-bold text-green-500 mb-4">
              Order Successful!
            </h2>
            <p className="text-gray-300 mb-6">
              Thank you for your order. Your food is on the way.
            </p>
            <button
              className="px-4 py-2 bg-orange-500 text-white rounded-full font-semibold hover:bg-orange-600 transition"
              onClick={() => {
                setShowModal(false);
                dispatch(clearCart());
              }}
            >
              Close
            </button>
          </div>
        </div>
      )
      }

    </div >
  );
};

export default CartPage;
