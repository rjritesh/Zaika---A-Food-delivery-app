import Header from "./Header";

const AboutPage = () => {
  return (
    <div className="bg-zinc-900 min-h-screen text-white p-10">
      <Header></Header>
      <div className="max-w-5xl mx-auto">
        {/* Hero Section */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-orange-500 mb-6">
          About Zaika
        </h1>
        <p className="text-gray-300 text-center max-w-2xl mx-auto mb-12">
          Zaika isn’t just about food delivery — it’s about delivering happiness
          in every bite. We bring your favorite meals from top restaurants
          straight to your doorstep, fresh, fast, and hassle-free.
        </p>

        {/* Mission */}
        <section className="bg-zinc-800 p-8 rounded-xl shadow-lg mb-12">
          <h2 className="text-2xl font-semibold text-orange-400 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Our mission is to redefine the way people experience food. Whether
            you’re craving a quick snack, a wholesome meal, or a late-night
            treat, Zaika ensures you get it delivered with the perfect blend of
            speed, taste, and quality.
          </p>
        </section>

        {/* Why Choose Us */}
        <section>
          <h2 className="text-3xl font-semibold text-center text-orange-400 mb-8">
            Why Choose Zaika?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-2">🍽️ Wide Variety</h3>
              <p className="text-gray-400">
                From street food to fine dining, we partner with hundreds of
                restaurants to offer endless choices.
              </p>
            </div>
            <div className="bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-2">⚡ Fast Delivery</h3>
              <p className="text-gray-400">
                We make sure your food reaches you fresh and hot, right on time,
                every time.
              </p>
            </div>
            <div className="bg-zinc-800 p-6 rounded-xl shadow-md hover:scale-105 transition">
              <h3 className="text-xl font-bold mb-2">💰 Best Deals</h3>
              <p className="text-gray-400">
                Enjoy exclusive discounts and offers on your favorite meals.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;
