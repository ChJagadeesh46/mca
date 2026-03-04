import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />

      {/* 🌈 HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Welcome to CloudCart 🛍️
          </h1>
          <p className="text-xl mb-8 opacity-95">
            Smart shopping. Fast delivery. Total trust.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/login">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
                Login
              </button>
            </Link>

            <Link to="/signup">
              <button className="bg-yellow-400 text-black px-8 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
                Signup
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* ✨ FEATURES */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12 text-gray-800">
            Why Choose CloudCart 💙
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { title: "Top Quality", icon: "🏆", color: "bg-blue-100" },
              { title: "Safe Payments", icon: "🔐", color: "bg-green-100" },
              { title: "Quick Shipping", icon: "🚀", color: "bg-yellow-100" },
              { title: "Always Support", icon: "📞", color: "bg-pink-100" },
            ].map((item, i) => (
              <div
                key={i}
                className={`${item.color} p-8 rounded-3xl shadow-lg hover:shadow-2xl hover:-translate-y-2 transition`}>
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🛒 CATEGORIES */}
      <section className="py-20 bg-gradient-to-r from-indigo-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-12">Browse Categories</h2>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {["👕 Fashion", "💻 Electronics", "🏡 Home", "🧴 Beauty", "📖 Books"].map(
              (cat, i) => (
                <div
                  key={i}
                  className="bg-white text-black p-6 rounded-2xl font-semibold shadow-lg hover:scale-105 transition">
                  {cat}
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 🔥 TRENDING PRODUCTS */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">
            Trending Now 🔥
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition">
                <div className="h-48 bg-gradient-to-r from-cyan-400 to-blue-500"></div>
                <div className="p-5 text-center">
                  <h3 className="font-semibold text-lg">Product {item}</h3>
                  <p className="text-gray-600 mb-3">₹1,299</p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 💥 OFFER */}
      <section className="py-16 bg-gradient-to-r from-emerald-400 to-teal-500 text-center text-white">
        <h2 className="text-4xl font-bold mb-4">Special Offer 40% OFF 🎉</h2>
        <p className="mb-6 text-lg">Only for today — don’t miss it</p>
        <button className="bg-white text-teal-600 px-8 py-3 rounded-2xl font-bold shadow-lg hover:scale-105 transition">
          Shop Now
        </button>
      </section>

      {/* 🚀 CTA */}
      <section className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Start Your Shopping Journey</h2>
        <p className="mb-8 text-gray-300">
          Create an account and enjoy exclusive deals.
        </p>

        <div className="flex justify-center gap-4">
          <Link to="/signup">
            <button className="bg-teal-500 px-8 py-3 rounded-2xl font-bold hover:bg-teal-600 transition">
              Get Started
            </button>
          </Link>

          <Link to="/login">
            <button className="bg-white text-black px-8 py-3 rounded-2xl font-bold hover:bg-gray-200 transition">
              Login
            </button>
          </Link>
        </div>
      </section>

      {/* 👨‍💻 TEAM */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-10">
            Meet Our Team 👨‍💻
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-center border shadow-lg rounded-2xl overflow-hidden">
              <thead className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                <tr>
                  <th className="p-3 border">S.No</th>
                  <th className="p-3 border">Name</th>
                  <th className="p-3 border">Email</th>
                  <th className="p-3 border">Role</th>
                </tr>
              </thead>

              <tbody className="bg-white">
                {[
                  {
                    name: "Arjun Reddy",
                    email: "arjun@cloudcart.com",
                    role: "Frontend Engineer",
                  },
                  {
                    name: "Neha Sharma",
                    email: "neha@cloudcart.com",
                    role: "Backend Engineer",
                  },
                  {
                    name: "Vikram Singh",
                    email: "vikram@cloudcart.com",
                    role: "UI/UX Designer",
                  },
                  {
                    name: "Ananya Rao",
                    email: "ananya@cloudcart.com",
                    role: "Product Manager",
                  },
                ].map((member, index) => (
                  <tr key={index} className="hover:bg-blue-50 transition">
                    <td className="p-3 border">{index + 1}</td>
                    <td className="p-3 border font-semibold">{member.name}</td>
                    <td className="p-3 border">{member.email}</td>
                    <td className="p-3 border">{member.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}