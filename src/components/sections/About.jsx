import { Shield, Target, Users, Award } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safety First",
    description:
      "Rigorous safety protocols and certified pilots ensure every mission meets the highest standards.",
  },
  {
    icon: Target,
    title: "Precision Data",
    description:
      "Advanced sensors and analytics deliver accurate, actionable insights for your operations.",
  },
  {
    icon: Users,
    title: "Expert Team",
    description:
      "Industry veterans with decades of combined experience in aviation and technology.",
  },
  {
    icon: Award,
    title: "Certified Excellence",
    description:
      "Transport Canada certified with comprehensive insurance coverage for all operations.",
  },
];

export default function About() {
  return (
    <section className="py-20 bg-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* LEFT CONTENT */}
          <div>
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wider">
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mt-4 mb-6 leading-tight">
              Your Trusted Partner for Aerial Intelligence
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At Volatus Aerospace, our mission is clear: to provide unmatched
              innovation, reliability, and expertise in every aerial
              intelligence solution. We merge cutting-edge technology with
              exceptional operational expertise.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Our methodology gives clients access to advanced data, elevating
              operational efficiency, reducing costs, and empowering accurate
              decision-making for mission success.
            </p>

            {/* TAILWIND BUTTON */}
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition cursor-pointer">
              Learn More About Us
            </button>
          </div>

          {/* RIGHT SIDE FEATURE GRID */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 rounded-xl bg-gray-50 border border-gray-200 shadow-sm hover:shadow-md transition-all"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-lg bg-blue-600/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>

                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
