import { Link } from "react-router-dom";
import { ArrowRight, Zap, Droplets, HardHat, Shield, Leaf, Mountain } from "lucide-react";

const industries = [
  {
    icon: Zap,
    title: "Energy & Utilities",
    description: "Power line inspections, solar farm monitoring, and grid infrastructure assessment.",
    href: "/industries/energy",
    color: "from-yellow-500/20 to-orange-500/20",
  },
  {
    icon: Droplets,
    title: "Oil & Gas",
    description: "Pipeline surveillance, refinery inspections, and environmental monitoring.",
    href: "/industries/oil-gas",
    color: "from-blue-500/20 to-cyan-500/20",
  },
  {
    icon: HardHat,
    title: "Construction",
    description: "Progress monitoring, site surveys, and volumetric measurements.",
    href: "/industries/construction",
    color: "from-amber-500/20 to-yellow-500/20",
  },
  {
    icon: Shield,
    title: "Public Safety",
    description: "Search and rescue, emergency response, and law enforcement support.",
    href: "/industries/public-safety",
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    icon: Leaf,
    title: "Agriculture",
    description: "Crop health monitoring, precision spraying, and yield optimization.",
    href: "/industries/agriculture",
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    icon: Mountain,
    title: "Mining",
    description: "Stockpile measurements, pit surveys, and safety inspections.",
    href: "/industries/mining",
    color: "from-stone-500/20 to-neutral-500/20",
  },
];

export default function Industries() {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">Industries</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4">
              Industries We Serve
            </h2>
          </div>
          <p className="text-gray-600 max-w-md">
            Full-scale aerial solutions across diverse industries, delivered by teams who understand your unique challenges.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((industry) => (
            <Link
              key={industry.title}
              to={industry.href}
              className="group relative p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:shadow-lg transition-all overflow-hidden"
            >
              {/* Hover Gradient Background */}
              <div
                className={`absolute inset-0 bg-linear-to-br ${industry.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
              />

              <div className="relative">
                {/* Icon + Arrow */}
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center group-hover:bg-white/50 transition">
                    <industry.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <ArrowRight className="w-5 h-5 text-gray-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>

                {/* Title + Description */}
                <h3 className="text-lg font-bold text-gray-900 mb-2">{industry.title}</h3>
                <p className="text-sm text-gray-600">{industry.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
