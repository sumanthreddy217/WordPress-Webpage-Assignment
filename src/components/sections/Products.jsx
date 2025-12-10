import React from 'react'
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import productDrone from "../../assets/product-drone.png";
import productThermal from "../../assets/product-thermal.png";
import productLidar from "../../assets/product-lidar.png";
import productSoftware from "../../assets/product-software.png";

const products = [
  {
    title: "Enterprise Drones",
    description: "Professional-grade UAVs for commercial operations",
    price: "Starting at $5,999",
    badge: "Best Seller",
    image: productDrone,
  },
  {
    title: "Thermal Payloads",
    description: "Advanced thermal imaging for inspections",
    price: "Starting at $2,499",
    badge: "New",
    image: productThermal,
  },
  {
    title: "LiDAR Sensors",
    description: "High-precision 3D mapping solutions",
    price: "Starting at $8,999",
    badge: null,
    image: productLidar,
  },
  {
    title: "Software Suite",
    description: "Complete data processing platform",
    price: "From $99/month",
    badge: "Popular",
    image: productSoftware,
  },
];

const Products = () => {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              Equipment
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4">
              Enterprise & Commercial Equipment
            </h2>
          </div>

          {/* Tailwind CTA Button */}
          <Link
            to="/equipment"
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-100 transition"
          >
            Browse All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.title}
              className="group relative p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition-all"
            >
              {/* Product Badge */}
              {product.badge && (
                <span className="absolute top-4 right-4 px-3 py-1 text-xs font-semibold rounded-full bg-blue-600 text-white z-10">
                  {product.badge}
                </span>
              )}

              {/* Product Image */}
              <div className="aspect-square rounded-xl bg-gray-100 flex items-center justify-center mb-6 overflow-hidden group-hover:bg-blue-50 transition-colors">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {product.title}
              </h3>

              <p className="text-sm text-gray-600 mb-4">{product.description}</p>

              <p className="text-sm font-semibold text-blue-600">{product.price}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Products
