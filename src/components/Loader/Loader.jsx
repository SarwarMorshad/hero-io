import React from "react";
import "./Loader.css";

const Loader = () => {
  const text = "LOADING".split("");
  return (
    <div className="wave-bouncing-loading-animation" role="alert" aria-busy="true" aria-label="Loading">
      {text.map((ch, i) => (
        <span key={i} style={{ "--item": i + 1 }}>
          {ch}
        </span>
      ))}
    </div>
  );
};

export default Loader;
