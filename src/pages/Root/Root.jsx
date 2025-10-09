import React from "react";
import NavBar from "../../components/Header/NavBar";
import Footer from "../../components/Footer/Footer";
import { Outlet } from "react-router";
import "../../index.css";

const Root = () => {
  return (
    <div className="max-w-11/12 mx-auto font-inter">
      <NavBar></NavBar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default Root;
