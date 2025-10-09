import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import { FaDownload, FaStar, FaComment } from "react-icons/fa";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { addToInstalled, isAppInstalled } from "../../utils/addToDB";

const AppDetails = () => {
  const { id } = useParams();
  const [app, setApp] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    const fetchApp = async () => {
      try {
        setLoading(true);
        const response = await fetch("/appData.json");
        const data = await response.json();
        const foundApp = data.find((app) => app.id === parseInt(id));

        if (foundApp) {
          setApp(foundApp);

          // Check if app is already installed
          const alreadyInstalled = isAppInstalled(foundApp.id);
          setIsInstalled(alreadyInstalled);
        }

        setLoading(false);
      } catch (error) {
        console.error("Error fetching app:", error);
        setLoading(false);
      }
    };

    fetchApp();
  }, [id]);

  const handleInstall = () => {
    const success = addToInstalled(app);

    if (success) {
      setIsInstalled(true);
      toast.success("App installed successfully!", {
        position: "top-center",
        autoClose: 3000,
      });
    } else {
      toast.info("App is already installed!", {
        position: "top-center",
        autoClose: 3000,
      });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-purple-600"></div>
      </div>
    );
  }

  if (!app) {
    return (
      <div className="text-center py-32">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">App Not Found</h2>
        <p className="text-gray-600 mb-8">The app you're looking for doesn't exist or has been removed.</p>

        <a
          href="/apps"
          className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Back to Apps
        </a>
      </div>
    );
  }

  // Prepare chart data from ratings
  const chartData = app.ratings.map((rating) => ({
    name: rating.name,
    count: rating.count,
  }));

  return (
    <div className="container mx-auto px-4 py-8">
      <ToastContainer />

      {/* App Information Section */}
      <div className="bg-white rounded-2xl p-8 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* App Image */}
          <div className="flex justify-center items-start">
            <div className="w-full max-w-xs h-64 bg-gray-200 rounded-2xl flex items-center justify-center p-6">
              <img src={app.image} alt={app.title} className="w-full h-full object-contain" />
            </div>
          </div>

          {/* App Details */}
          <div className="md:col-span-3">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">{app.title}</h1>
            <p className="text-gray-500  mb-8">
              Developed by <span className="text-purple-600 font-semibold mb-8">{app.companyName}</span>
            </p>

            <hr className="border-t-2  border-purple-300 my-4" />

            {/* Stats - Horizontal Layout */}
            <div className="grid grid-cols-3 gap-8 mb-8">
              {/* Downloads */}
              <div>
                <div className="flex flex-col justify-start items-center gap-2 mb-2">
                  <FaDownload className="text-2xl text-green-500" />
                  <p className="text-sm text-gray-600">Downloads</p>
                  <p className="text-4xl font-bold text-gray-900">{(app.downloads / 1000000).toFixed(0)}M</p>
                </div>
              </div>

              {/* Average Rating */}
              <div>
                <div className="flex flex-col justify-start items-center gap-2 mb-2">
                  <FaStar className="text-2xl text-orange-500" />
                  <p className="text-sm text-gray-600">Average Ratings</p>
                  <p className="text-4xl font-bold text-gray-900">{app.ratingAvg}</p>
                </div>
              </div>

              {/* Total Reviews */}
              <div>
                <div className="flex flex-col justify-start items-center gap-2 mb-2">
                  <FaComment className="text-2xl text-purple-500" />
                  <p className="text-sm text-gray-600">Total Reviews</p>
                  <p className="text-4xl font-bold text-gray-900">{(app.reviews / 1000).toFixed(0)}K</p>
                </div>
              </div>
            </div>

            {/* Install Button */}
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`px-8 py-3 rounded-lg font-semibold text-white text-lg transition-all ${
                isInstalled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#00d390] hover:opacity-90  transition-opacity cursor-pointer"
              }`}
            >
              {isInstalled ? `Installed (${app.size} MB)` : `Install Now (${app.size} MB)`}
            </button>
          </div>
        </div>
      </div>
      <hr className="border-t-2  border-gray-200 my-4" />
      {/* Ratings Chart Section */}
      <div className="bg-white rounded-2xl  p-8 mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Ratings</h2>
        <ResponsiveContainer width="100%" height={350}>
          <BarChart
            data={[...chartData].reverse()}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, "dataMax"]} axisLine={false} tickLine={false} />
            <XAxis
              type="number"
              domain={[0, 12000]}
              ticks={[0, 3000, 6000, 9000, 12000]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 14, fill: "#6b7280" }}
            />
            <YAxis
              type="category"
              dataKey="name"
              width={70}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 14, fill: "#6b7280" }}
            />
            <Tooltip
              cursor={{ fill: "rgba(99, 46, 227, 0.1)" }}
              contentStyle={{
                backgroundColor: "#fff",
                border: "1px solid #e5e7eb",
                borderRadius: "8px",
              }}
            />
            <Bar dataKey="count" fill="#fb923c" radius={[0, 8, 8, 0]} barSize={25} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <hr className="border-t-2  border-gray-200 my-4" />
      {/* Description Section */}
      <div className="bg-white rounded-2xl  p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Description</h2>
        <p className="text-gray-700 leading-relaxed whitespace-pre-line">{app.description}</p>
      </div>
    </div>
  );
};

export default AppDetails;
