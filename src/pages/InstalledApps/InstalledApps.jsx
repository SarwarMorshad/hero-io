import React, { useState, useEffect } from "react";
import { FaDownload, FaStar } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getInstalledApps, removeFromInstalled } from "../../utils/addToDB";

const InstalledApps = () => {
  const [installedApps, setInstalledApps] = useState([]);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    // Get installed apps from localStorage using utils
    const installed = getInstalledApps();
    setInstalledApps(installed);
  }, []);

  const handleUninstall = (appId) => {
    // Remove app from installed list using utils
    const updatedApps = removeFromInstalled(appId);
    setInstalledApps(updatedApps);

    toast.success("App uninstalled successfully!", {
      position: "top-center",
      autoClose: 3000,
    });
  };

  const handleSort = (e) => {
    const sortType = e.target.value;
    setSortBy(sortType);

    let sortedApps = [...installedApps];

    if (sortType === "downloads-desc") {
      sortedApps.sort((a, b) => b.downloads - a.downloads);
    } else if (sortType === "downloads-asc") {
      sortedApps.sort((a, b) => a.downloads - b.downloads);
    }

    setInstalledApps(sortedApps);
  };

  const formatDownloads = (num) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(0) + "M";
    } else if (num >= 1000) {
      return (num / 1000).toFixed(0) + "K";
    }
    return num.toString();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <ToastContainer />

      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Your Installed Apps</h2>
        <p className="text-gray-600 text-lg">Explore All Trending Apps on the Market developed by us</p>
      </div>

      {/* Apps Count and Sort */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        {/* Apps Count */}
        <div className="text-lg font-semibold text-gray-900">{installedApps.length} Apps Found</div>

        {/* Sort Dropdown */}
        <div className="relative">
          <select
            value={sortBy}
            onChange={handleSort}
            className="px-6 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent bg-white cursor-pointer appearance-none pr-10"
          >
            <option value="default">Sort By Downloads</option>
            <option value="downloads-desc">High to Low</option>
            <option value="downloads-asc">Low to High</option>
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Apps List */}
      {installedApps.length > 0 ? (
        <div className="space-y-4">
          {installedApps.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition-shadow"
            >
              {/* Left Section - App Info */}
              <div className="flex items-center gap-6">
                {/* App Image */}
                <div className="w-20 h-20 bg-gray-200 rounded-xl flex items-center justify-center p-3">
                  <img src={app.image} alt={app.title} className="w-full h-full object-contain" />
                </div>

                {/* App Details */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{app.title}</h3>
                  <div className="flex items-center gap-4 text-sm">
                    {/* Downloads */}
                    <div className="flex items-center gap-1 text-green-500">
                      <FaDownload />
                      <span className="font-medium">{formatDownloads(app.downloads)}</span>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 text-orange-500">
                      <FaStar />
                      <span className="font-medium">{app.ratingAvg}</span>
                    </div>

                    {/* Size */}
                    <div className="text-gray-600">
                      <span className="font-medium">{app.size} MB</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Section - Uninstall Button */}
              <button
                onClick={() => handleUninstall(app.id)}
                className="bg-green-500 hover:bg-green-600 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
              >
                Uninstall
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-gray-500 text-lg">No installed apps yet!</p>
          <p className="text-gray-400 mt-2">Install apps from the Apps page to see them here.</p>
        </div>
      )}
    </div>
  );
};

export default InstalledApps;
