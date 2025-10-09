import React from "react";
import { Link } from "react-router";
import { FaDownload, FaStar } from "react-icons/fa";

const App = ({ app }) => {
  const { id, image, title, downloads, ratingAvg } = app;

  // Format downloads (e.g., 2500000 -> 2.5M)
  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(1) + "K";
    }
    return num.toString();
  };

  return (
    <Link to={`/apps/${id}`}>
      <div
        className="bg-white rounded-2xl shadow-lg hover:shadow-xl
                transform-gpu transition duration-300
                hover:scale-[1.05] hover:-translate-y-0.8
                overflow-hidden cursor-pointer p-4"
      >
        {/* App Image */}
        <div className=" bg-gray-200 rounded-2xl flex items-center justify-center mb-4 p-6">
          <img src={image} alt={title} className="rounded-2xl object-contain" />
        </div>

        {/* App Title */}
        <h3 className="text-base font-semibold text-gray-900 mb-3 h-12 overflow-hidden">
          <span className="line-clamp-2">{title}</span>
        </h3>

        {/* Downloads and Rating */}
        <div className="flex items-center justify-between">
          {/* Downloads */}
          <div
            className="flex items-center gap-1 text-green-500 bg-green-50 px-3 
          py-1 rounded-md"
          >
            <FaDownload className="text-xs" />
            <span className="text-sm font-semibold">{formatDownloads(downloads)}</span>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 text-orange-500 bg-orange-50 px-3 py-1 rounded-md">
            <FaStar className="text-xs" />
            <span className="text-sm font-semibold">{ratingAvg}</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default App;
