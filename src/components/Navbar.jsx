import React from "react";
import { FaCartShopping } from "react-icons/fa6";
import { useSelector } from "react-redux";
import { NavLink } from "react-router";
const Navbar = () => {
  const cart=useSelector((state)=>state.cart.items)
  return (
    <nav className="flex max-w-6xl mx-auto items-center h-20 justify-between">
      <NavLink to="/">
        <div className="ml-5">
          <img src="assets\logo.png" height="150px" width="150px" alt="" />
        </div>
      </NavLink>
      <div className="flex items-center font-medium text-slate-100 mr-5 space-x-6">
        <NavLink to="/">
          <p>Home</p>
        </NavLink>

        <NavLink to="/cart">
          <div className="relative">
            <FaCartShopping className="text-2xl"/>
            {
              cart.length>0 &&<span className="absolute -top-1 -right-2 bg-green-600 text-xs w-5 h-5 flex justify-center items-center animate-bounce rounded-full text-white">{cart.length}</span>
            }
            
          </div>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
