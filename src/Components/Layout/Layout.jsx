import React from "react";
import img from "./img/logo.png";
import "./Layout.css";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
const Layout = () => {
    const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
navigate("/login");
  };
  return (
    <>
      <div className="flex">
        <div className="max-w-64 bg-gray-800 h-screen flex flex-col justify-baseline">
          <div className="img-side-bar w-1/2">
            <img src={img} alt="logo" />
          </div>
          <div className="sidebar-nav flex flex-col mx-3 gap-2">
            <NavLink to="/">Products</NavLink>
            <NavLink to="/category">Category</NavLink>
            <NavLink to="/discount">Discount</NavLink>
            <NavLink to="/size">Size</NavLink>
            <NavLink to="/colors">Colors</NavLink>
            <NavLink to="/faq">Faq</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <NavLink to="/team">Team</NavLink>
            <NavLink to="/news">News</NavLink>
          </div>
        </div>
        <div className="relative flex w-screen flex-col">
          <div className=" flex justify-end">
            <button
              onClick={(e) => {
                logout();
              }}
              className="my-2.5 mx-5 py-2 px-4 rounded-[8px] bg-red-500 text-white cursor-pointer border-gray-300 hover:bg-red-700"
            >
              log Out
            </button>
          </div>
          <div>
            <Outlet></Outlet>
          </div>
        </div>
      </div>
    </>
  );
};

export default Layout;
