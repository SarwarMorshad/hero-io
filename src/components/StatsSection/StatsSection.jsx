import React from "react";

const StatsSection = () => {
  const stats = [
    {
      label: "Total Downloads",
      value: "29.6M",
      growth: "21% More Than Last Month",
    },
    {
      label: "Total Reviews",
      value: "906K",
      growth: "46% More Than Last Month",
    },
    {
      label: "Active Apps",
      value: "132+",
      growth: "31 More Will Launch",
    },
  ];

  return (
    <div
      className="py-16 px-4"
      style={{
        background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
          Trusted By Millions, Built For You
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-white">
              {/* Label */}
              <p className="text-sm md:text-base font-medium mb-2 opacity-90">{stat.label}</p>

              {/* Value */}
              <h3 className="text-5xl md:text-6xl font-bold mb-2">{stat.value}</h3>

              {/* Growth */}
              <p className="text-sm md:text-base opacity-80">{stat.growth}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsSection;
