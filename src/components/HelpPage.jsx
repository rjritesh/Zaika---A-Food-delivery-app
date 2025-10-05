import React from "react";
import Header from "./Header";

const HelpPage = () => {
  return (
    <div className="bg-zinc-900 min-h-screen text-white p-10">
      <Header></Header>
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-center text-orange-500 mb-10">
          Help & Support
        </h1>
        <p className="text-gray-300 text-center mb-12">
          Got a question? We’re here to help! Check out some of the most
          frequently asked questions below.
        </p>

        {/* FAQ Section */}
        <div className="space-y-6">
          <div className="bg-zinc-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              📦 How do I place an order?
            </h3>
            <p className="text-gray-400">
              Browse restaurants, add your favorite items to the cart, and
              proceed to checkout. Once confirmed, you can track your order live
              in the app.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              💳 What payment methods are accepted?
            </h3>
            <p className="text-gray-400">
              We accept UPI, credit/debit cards, net banking, and cash on
              delivery (where available).
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              🚚 How can I track my order?
            </h3>
            <p className="text-gray-400">
              After placing an order, you’ll see live updates on your delivery
              status under the "My Orders" section.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              ❌ What if I want to cancel an order?
            </h3>
            <p className="text-gray-400">
              Orders can be canceled within 2 minutes of placing them from the
              "My Orders" page. After preparation begins, cancellation may not
              be possible.
            </p>
          </div>

          <div className="bg-zinc-800 p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-semibold mb-2">
              📞 How do I contact support?
            </h3>
            <p className="text-gray-400">
              You can reach us anytime at{" "}
              <span className="text-orange-400">support@zaika.com</span> or use the
              in-app chat for instant help.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpPage;
