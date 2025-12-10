import React from 'react'
import { CheckCircle } from "lucide-react";
import trainingBg from "../../assets/training-bg.jpg";

const features = [
  "Transport Canada Certified Programs",
  "Flexible Online & In-Person Options",
  "Expert Industry Instructors",
  "Hands-On Practical Training",
  "Job Placement Assistance",
  "Ongoing Support & Resources",
];

const Training = () => {
  return (
    <section className="py-20 bg-slate-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT CONTENT */}
          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              Volatus Academy
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6">
              Industry-Leading Drone Training
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              Stay ahead in the drone industry by acquiring the skills that set you apart. 
              Our flexible, inclusive programs cover essential knowledge for every aspiring pilot.
            </p>

            {/* FEATURES LIST */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="text-sm text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            {/* CTA BUTTON */}
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium hover:bg-blue-700 transition cursor-pointer">
              Explore Training Programs
            </button>
          </div>

          {/* RIGHT VISUAL PANEL */}
          <div className="relative">
            <div className="aspect-[4/3] max-w-lg mx-auto relative">

              {/* Decorative Background Layer */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/20 to-blue-500/5 rotate-3 scale-105"></div>

              {/* Main Image Wrapper */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={trainingBg}
                  alt="Drone pilot training session"
                  className="w-full h-full object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent"></div>
              </div>

              {/* STATS OVERLAY */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-white/90 backdrop-blur-md border border-gray-200 shadow-md">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-blue-600">1000+</p>
                    <p className="text-xs text-gray-600">Certified Pilots</p>
                  </div>

                  <div>
                    <p className="text-2xl font-bold text-blue-600">98%</p>
                    <p className="text-xs text-gray-600">Pass Rate</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Training
