import React, { useState, useEffect } from "react";
import App from "../../components/App/App";
import { FaSearch, FaTimes } from "react-icons/fa";
import AppNotFound from "../appNotFound/appNotFound";
import Loader from "../../components/Loader/Loader";

const AllApps = () => {
  const [appsData, setAppsData] = useState([]);
  const [filteredApps, setFilteredApps] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/appData.json");
        const data = await response.json();
        setAppsData(data);
        setFilteredApps(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Handle search
  useEffect(() => {
    setSearching(true);
    const timer = setTimeout(() => {
      if (searchQuery.trim() === "") {
        setFilteredApps(appsData);
      } else {
        const filtered = appsData.filter((app) =>
          app.title.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredApps(filtered);
      }
      setSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, appsData]);

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our All Applications</h2>
        <p className="text-gray-600 text-lg">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
      </div>

      {/* Apps Count and Search */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        {/* Apps Count */}
        <div className="text-lg font-semibold text-gray-900">({filteredApps.length}) Apps Found</div>

        {/* Search Input */}
        <div className="relative w-full md:w-96">
          <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search Apps"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <FaTimes />
            </button>
          )}
        </div>
      </div>

      {/* Apps Grid or Not Found */}
      {searching ? (
        <div className="flex justify-center items-center py-32">
          <Loader />
        </div>
      ) : filteredApps.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredApps.map((app) => (
            <App key={app.id} app={app} />
          ))}
        </div>
      ) : (
        <AppNotFound onClearSearch={handleClearSearch} />
      )}
    </div>
  );
};

export default AllApps;
