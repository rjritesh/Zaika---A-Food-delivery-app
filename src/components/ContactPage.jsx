import {  MapPin, Phone } from "lucide-react";
import Header from "./Header";

const ContactPage = () => {
  return (
    <div className="bg-zinc-900 min-h-screen text-white p-10">
      <Header></Header>
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <h1 className="text-5xl font-bold text-orange-500 mb-4 text-center">
          Contact Us
        </h1>
        <p className="text-gray-300 mb-12 text-center max-w-2xl mx-auto">
          Have a question, feedback, or partnership inquiry? We’d love to hear
          from you. Fill out the form below or reach us directly through the
          details provided.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Form */}
          <form className="space-y-6 bg-zinc-800 p-8 rounded-xl shadow-lg">
            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-gray-300 font-medium">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full px-4 py-2 rounded-lg bg-zinc-700 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 font-semibold py-3 rounded-lg transition shadow-md"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="bg-zinc-800 p-8 rounded-xl shadow-lg space-y-6">
            <h2 className="text-2xl font-semibold text-orange-500 mb-4">
              Get in Touch
            </h2>
            <p className="text-gray-300">
              Have questions about orders, feedback, or collaboration? Reach us
              directly:
            </p>

            <div className="space-y-4">
              <p>
                <MapPin></MapPin> <span className="text-gray-400">Kolkata, West Bengal, India</span>
              </p>
              <p>
                <Phone></Phone> <span className="text-gray-400">+91 98765 43210</span>
              </p>
              <p>
                ✉️ <span className="text-gray-400">support@zaika.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
