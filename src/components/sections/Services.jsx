import React from 'react'
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import serviceInspection from "../../assets/service-inspection.png";
import serviceLidar from "../../assets/service-lidar.png";
import serviceSurveillance from "../../assets/service-surveillance.png";
import serviceCargo from "../../assets/service-cargo.png";

const services = [
  {
    title: "Drone Inspections",
    description:
      "High-quality, cost-effective drone-based images, video, and data for analysis, surveying, mapping, and more.",
    href: "/services/inspections",
    features: ["Thermal Imaging", "Visual Inspections", "Digital Twins"],
    image: serviceInspection,
  },
  {
    title: "LiDAR Services",
    description:
      "Leverage the latest aerial, terrestrial, bathymetric, and subsurface data collection technology.",
    href: "/services/lidar",
    features: ["3D Mapping", "Terrain Analysis", "Volume Calculations"],
    image: serviceLidar,
  },
  {
    title: "Aviation Services",
    description:
      "Fixed-wing and rotary surveillance operations ensuring your assets are protected and monitored with precision.",
    href: "/services/aviation",
    features: ["Aerial Surveillance", "Border Security", "Pipeline Monitoring"],
    image: serviceSurveillance,
  },
  {
    title: "Cargo Solutions",
    description:
      "Remote operations and cargo delivery solutions for hard-to-reach locations and emergency response.",
    href: "/services/cargo",
    features: ["Remote Delivery", "Emergency Response", "Medical Supplies"],
    image: serviceCargo,
  },
];

const Services = () => {
  return (
    <section className="py-20 bg-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
            Our Services
          </span>

          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
            Comprehensive Aerial Solutions
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Explore our diverse range of drone and fixed-wing services tailored to meet your exact needs.
            Each service is designed to optimize efficiency, accuracy, and safety.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service) => (
            <Link
              key={service.title}
              to={service.href}
              className="group rounded-2xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-lg transition-all"
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">{service.title}</h3>

                  <ArrowRight
                    className="w-5 h-5 text-gray-400 group-hover:text-blue-600 
                    group-hover:translate-x-1 transition-all mt-1"
                  />
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                {/* Feature Pills */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 text-xs font-medium rounded-full 
                      bg-gray-100 text-gray-700 border border-gray-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Services
