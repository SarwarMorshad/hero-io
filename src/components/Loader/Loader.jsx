import React from "react";
import logo from "../../assets/logo.png";
import "../../index.css";

const Loader = () => {
  return (
    <div className="font-inter flex items-center justify-center space-x-4">
      <div className="text-6xl font-bold text-purple-600 flex items-center gap-2">
        <span className="inline-block" style={{ animationDelay: "0.1s" }}>
          <img src={logo} alt="logo" className="w-36 h-36 mx-1 animate-spin" />
        </span>
      </div>
    </div>
  );
};

export default Loader;
