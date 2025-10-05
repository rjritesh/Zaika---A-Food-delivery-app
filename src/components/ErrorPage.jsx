import React from "react";
import { Link } from "react-router-dom";

const ErrorPage = () => {
  return (
    <div className="bg-zinc-900 min-h-screen flex flex-col justify-center items-center text-gray-200 px-4">
      <h1 className="text-6xl font-bold mb-4 text-white">404</h1>
      <h2 className="text-2xl mb-6">Oops! Page Not Found</h2>
      <p className="text-gray-400 mb-6 text-center max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="px-6 py-2 bg-orange-500 text-white rounded-md font-semibold hover:bg-orange-600 transition"
      >
        Go to Homepage
      </Link>
    </div>
  );
};

export default ErrorPage;
