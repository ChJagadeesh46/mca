import React from "react";
import Navbar from "../components/Navbar";

const Signup = () => {
  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-50 to-cyan-50 px-4">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
          
          <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
            Create Account
          </h2>

          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Full Name"
              className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="email"
              placeholder="Email"
              className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <input
              type="password"
              placeholder="Password"
              className="border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <button className="bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              Register
            </button>
          </form>

        </div>
      </div>
    </>
  );
};

export default Signup;