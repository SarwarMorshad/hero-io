import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import App from "../App/App";

const TrendingApps = () => {
  const [appsData, setAppsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/appData.json");
        const data = await response.json();
        setAppsData(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="text-center py-16">Loading apps...</div>;
  }

  // Show only first 8 apps for trending section
  const trendingApps = appsData.slice(0, 8);

  const handleShowAll = () => {
    navigate("/apps");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Trending Apps</h2>
        <p className="text-gray-600 text-lg">Explore All Trending Apps on the Market developed by us</p>
      </div>

      {/* Apps Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {trendingApps.map((app) => (
          <App key={app.id} app={app} />
        ))}
      </div>

      {/* Show All Button */}
      <div className="text-center">
        <button
          onClick={handleShowAll}
          className="px-8 py-3 text-white font-semibold rounded-lg hover:opacity-90  transition-opacity cursor-pointer"
          style={{
            background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
          }}
        >
          Show All
        </button>
      </div>
    </div>
  );
};

export default TrendingApps;
