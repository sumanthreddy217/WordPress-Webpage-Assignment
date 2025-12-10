import { ArrowRight, Play } from "lucide-react";
import heroBg from "../../assets/hero-bg.png";

export default function Home() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroBg}
          alt="Drone flying at sunset"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1220]/95 via-[#0A1220]/75 to-[#0A1220]/40" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 pt-20 justify-center flex">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/40 mb-8 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-sm font-medium text-blue-100">
              Industry-Leading Aerial Solutions
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-6 animate-fade-up animation-delay-200">
            The Sky Is Not <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">
              The Limit.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-xl leading-relaxed animate-fade-up animation-delay-400">
            It's where we begin. Providing unmatched innovation, reliability, and
            expertise in every aerial intelligence mission.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-600">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg text-lg font-medium flex items-center gap-2 hover:bg-blue-700 transition cursor-pointer">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>

            <button className="px-6 py-3 border border-white/40 text-white rounded-lg text-lg font-medium flex items-center gap-2 hover:bg-white/10 transition">
              <Play className="w-5 h-5" />
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg animate-fade-up animation-delay-800">
            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">15+</p>
              <p className="text-sm text-gray-300 mt-1">Years Experience</p>
            </div>

            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">500+</p>
              <p className="text-sm text-gray-300 mt-1">Projects Completed</p>
            </div>

            <div>
              <p className="text-3xl md:text-4xl font-bold text-blue-400">50+</p>
              <p className="text-sm text-gray-300 mt-1">Expert Pilots</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
