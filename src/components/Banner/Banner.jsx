import React from "react";
import { FaGooglePlay, FaApple } from "react-icons/fa";
import heroImage from "../../assets/hero.png";

const Banner = () => {
  return (
    <div className="relative py-16 px-4 overflow-hidden">
      {/* Main Content */}
      <div className="max-w-6xl mx-auto text-center relative z-10">
        {/* Heading */}
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          We Build{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{
              background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Productive
          </span>{" "}
          Apps
        </h1>

        {/* Description */}
        <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-8">
          At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more
          exciting. Our goal is to turn your ideas into digital experiences that truly make an impact.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mb-16">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white border-2 border-gray-300 px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
          >
            <FaGooglePlay className="text-2xl text-blue-600" />
            <div className="text-left">
              <p className="text-sm font-semibold">Google Play</p>
            </div>
          </a>

          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white border-2 border-gray-300 px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
          >
            <FaApple className="text-2xl text-gray-900" />
            <div className="text-left">
              <p className="text-sm font-semibold">App Store</p>
            </div>
          </a>
        </div>

        {/* Phone Mockup */}
        <div className="relative flex justify-center items-center h-[500px]">
          {/* Center Phone */}
          <div className="relative z-20">
            <img src={heroImage} alt="Hero Phone" className=" drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
