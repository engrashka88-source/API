import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Hero() {
  const [Product, setProduct] = useState([]);

  const getProduct = () => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProduct(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <p className="text-orange-500 font-semibold mb-3">
            New Collection
          </p>

          <h1 className="text-5xl font-bold leading-tight">
            Welcome to The Most Outstanding
            <span className="text-orange-500"> Jacket Store </span>
            in the Entire Country
          </h1>

          <p className="text-gray-600 mt-5 text-lg">
            Discover the latest fashion jackets with premium quality and
            affordable prices.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-black text-white px-6 py-3 rounded-lg">
              Shop Now
            </button>

            <Link to="/product">
              <button className="border border-black px-6 py-3 rounded-lg">
                View Products
              </button>
            </Link>
          </div>
        </div>

        
        <div className="flex justify-center">
          {Product[0] && (
            <img
              className="w-[500px] h-[500px] object-contain"
              src={Product[13].image}
              alt=""
            />
          )}
        </div>

      </div>
    </div>
  );
}

export default Hero;