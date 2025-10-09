import React from "react";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen font-sans">
      <section className="py-10 bg-white">
        <div className="container mx-auto">
          <div className="flex justify-center">
            <div className="text-center">
              <div
                className="bg-center bg-cover h-96 flex items-center justify-center"
                style={{
                  backgroundImage:
                    "url('https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif')",
                }}
              >
                <h1 className="text-6xl font-bold text-gray-800">404</h1>
              </div>

              <div className="mt-[-50px]">
                <h3 className="text-2xl font-semibold mb-4 text-gray-800">Look like you're lost</h3>
                <p className="mb-6 text-gray-600">The page you are looking for is not available!</p>
                <Link
                  to="/apps"
                  className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Go to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ErrorPage;
