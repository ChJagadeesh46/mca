import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">

        {/* Left — Logo */}
        <div className="text-2xl font-bold cursor-pointer text-yellow-300">
          MyLogo
        </div>

        {/* Center — Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li className="hover:text-yellow-300 transition">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-yellow-300 transition">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-yellow-300 transition">
            <Link to="/services">Services</Link>
          </li>
          <li className="hover:text-yellow-300 transition">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Right — Auth Buttons */}
        <div className="space-x-4">

          {/* Login Button */}
          <Link to="/login">
            <button className="px-4 py-1 border border-yellow-300 text-yellow-300 rounded hover:bg-yellow-300 hover:text-blue-800 transition">
              Login
            </button>
          </Link>

          {/* Signup Button */}
          <Link to="/signup">
            <button className="px-4 py-1 bg-yellow-300 text-blue-800 rounded hover:bg-yellow-400 transition">
              Sign Up
            </button>
          </Link>
          
          <Link to="/Product">
            <button className="px-4 py-1 bg-yellow-300 text-blue-800 rounded hover:bg-yellow-400 transition">
              Products
            </button>
          </Link>

        </div>

      </div>
    </nav>
  );
};

export default Navbar;