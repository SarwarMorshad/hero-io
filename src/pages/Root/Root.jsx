import React, { useEffect, useState } from "react";
import NavBar from "../../components/Header/NavBar";
import Footer from "../../components/Footer/Footer";
import { Outlet, useLocation } from "react-router";
import Loader from "../../components/Loader/Loader";
import "../../index.css";

const Root = () => {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="max-w-11/12 mx-auto font-inter">
      <NavBar></NavBar>
      {loading && (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
          <Loader />
        </div>
      )}
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
