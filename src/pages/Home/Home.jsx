import React from "react";
import Banner from "../../components/Banner/Banner";
import StatsSection from "../../components/StatsSection/StatsSection";
import TrendingApps from "../../components/TrendingApps/TrendingApps";

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <StatsSection></StatsSection>
      <TrendingApps></TrendingApps>
    </div>
  );
};

export default Home;
