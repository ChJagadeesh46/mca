// src/pages/Login.jsx

import React from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Login() {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Login Section */}
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 px-4">
        <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

          {/* Title */}
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Login to CloudCart
          </h2>

          {/* Form */}
          <form className="flex flex-col gap-4">

            {/* Email */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
            >
              Login
            </button>

          </form>

          {/* Extra Links */}
          <p className="text-center text-sm text-gray-600 mt-4">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="text-teal-600 font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>

        </div>
      </div>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default Login;