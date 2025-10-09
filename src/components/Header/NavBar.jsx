import React from "react";
import "../../index.css";
import { Link, NavLink } from "react-router";
import { FaGithub } from "react-icons/fa";
import logo from "../../assets/logo.png";

const NavBar = () => {
  const links = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          `text-[18px] font-semibold mr-4 ${isActive ? "text-purple-600 border-b-2 border-purple-600" : ""}`
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/apps"
        className={({ isActive }) =>
          `text-[18px] font-semibold mr-4 ${isActive ? "text-purple-600 border-b-2 border-purple-600" : ""}`
        }
      >
        Apps
      </NavLink>
      <NavLink
        to="/installed"
        className={({ isActive }) =>
          `text-[18px] font-semibold mr-4 ${isActive ? "text-purple-600 border-b-2 border-purple-600" : ""}`
        }
      >
        Installations
      </NavLink>
    </>
  );

  return (
    <nav className="font-inter navbar bg-base-100 shadow-lg mb-16 sticky top-0 z-50 px-4 opacity-90">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#8b5cf6"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <div className="flex items-center gap-4">
          <img src={logo} alt="" className="w-12 h-12" />
          <Link to="/" className="text-3xl font-bold text-purple-500">
            HERO.IO
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end hidden sm:flex">
        <a
          href="https://github.com/SarwarMorshad"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-white font-semibold px-6 py-3 rounded-lg transition-opacity hover:opacity-90 mr-2"
          style={{
            background: "linear-gradient(125.07deg, rgba(99, 46, 227, 1), rgba(159, 98, 242, 1) 100%)",
          }}
        >
          <FaGithub className="text-2xl" />
          <span>Contribute</span>
        </a>
      </div>
    </nav>
  );
};

export default NavBar;
