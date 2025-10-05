import { Link } from "react-router-dom";

// import { BG_VIDEO } from "../utils/constant"
import LandingFoot from "./LandingFoot";

const LandingPage = () => {
  return (
    <div className="font-sans bg-gray-50">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center filter "
        >
          <video
            src="/bg.mp4"
            autoPlay
            loop
            muted
            className="absolute inset-0 w-full h-full object-cover"
          />

        </div>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black opacity-70"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-white">
          <h1 className="text-6xl md:text-6xl font-bold mb-4">
            Zaika – Taste Redefined
          </h1>
          <p className="text-lg md:text-2xl mb-8 max-w-2xl">
            Experience fast & easy online ordering
          </p>
          <Link to="/home"> <button className="bg-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition shadow-lg cursor-pointer">
            Order Now
          </button></Link>

        </div>
      </section>



      <LandingFoot></LandingFoot>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 py-6 text-center">
        © 2025 Zaika. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
