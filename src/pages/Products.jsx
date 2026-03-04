import { useEffect, useState } from "react";
import Footer from "../components/Footer";

const Products = () => {
  const [data, setData] = useState({ products: [] });

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((response) => setData(response));
  }, []);

  return (
    <>
      {/* LIGHT BACKGROUND (same feel as image) */}
      <section className="bg-gray-100 py-10 px-6">
        <h1 className="text-2xl font-bold mb-6">Products</h1>

        {/* 🔽 VERTICAL GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition duration-300 p-4"
            >
              {/* Trending tag */}
              <span className="inline-block bg-orange-500 text-white text-xs px-2 py-1 rounded mb-2">
                Trending
              </span>

              <img
                src={product.thumbnail}
                alt={product.title}
                className="h-40 w-full object-contain mb-4"
              />

              <h2 className="font-semibold text-sm line-clamp-2">
                {product.title}
              </h2>

              <div className="flex items-center gap-1 text-sm mt-1">
                ⭐ <span>{product.rating}</span>
              </div>

              <p className="text-gray-400 text-xs mt-1 line-through">
                ₹ {(product.price * 1.2).toFixed(0)}
              </p>

              <p className="text-black font-bold">
                ₹ {product.price}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Products;