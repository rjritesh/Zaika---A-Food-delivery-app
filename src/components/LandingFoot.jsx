import { Store, MapPin, ShoppingBag } from "lucide-react";

const LandingFoot = () => {
  return (
    <div className="relative min-h-screen bg-gray-100 flex flex-col justify-center items-center px-6 py-12 overflow-hidden">
      

      {/* Floating Images */}
      <img
        src="https://b.zmtcdn.com/data/o2_assets/110a09a9d81f0e5305041c1b507d0f391743058910.png"
        alt="burger"
        className="absolute top-20 left-40 w-60 animate-float"
      />
  
      <img
        src="https://b.zmtcdn.com/data/o2_assets/b4f62434088b0ddfa9b370991f58ca601743060218.png"
        alt="biryani"
        className="absolute bottom-32 right-40 w-60 animate-float"
      />
   

      {/* Center Content */}
      <div className="text-center max-w-2xl relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-orange-500 mb-4">
          Better food for more people
        </h1>
        <p className="text-gray-600 text-lg">
          For over a decade, we’ve enabled our customers to discover new tastes,
          delivered right to their doorstep
        </p>
      </div>

      {/* Metrics Section */}
      <div className="mt-12 bg-gray-100 shadow-lg rounded-2xl px-10 py-6 flex flex-col md:flex-row gap-8 md:gap-20 items-center text-center relative z-10">
        <div>
          <p className="text-2xl font-bold">3,00,000+</p>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <Store size={20} /> <span>restaurants</span>
          </div>
        </div>
        <div>
          <p className="text-2xl font-bold">800+</p>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin size={20} /> <span>cities</span>
          </div>
        </div>
        <div>
          <p className="text-2xl font-bold">3 billion+</p>
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <ShoppingBag size={20} /> <span>orders delivered</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingFoot;
