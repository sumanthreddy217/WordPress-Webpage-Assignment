import React from "react";
import { ArrowRight, Phone } from "lucide-react";

const CTA = () => {
  return (
    <section className="py-20 bg-gray-900/98 relative overflow-hidden">
      
      {/* Background Glow Circles */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-6 z-10">
        <div className="text-center">

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>

          {/* Subheading */}
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
            Get in touch with our team of experts to discuss how our aerial intelligence 
            solutions can help optimize your business operations and reduce costs.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">

            {/* Primary Button */}
            <button className="px-8 py-4 rounded-lg bg-white text-blue-600 font-semibold text-lg flex items-center gap-2 hover:bg-blue-50 transition shadow-md">
              Request a Quote
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Outline Button */}
            <a
              href="tel:1-833-865-2887"
              className="px-8 py-4 rounded-lg border border-white/40 text-white font-semibold text-lg flex items-center gap-2 hover:bg-white/10 transition backdrop-blur-sm shadow-md"
            >
              <Phone className="w-5 h-5" />
              1-833-865-2887
            </a>
          </div>

          {/* Bottom Note */}
          <p className="text-sm text-white/70 mt-8">
            Free consultation • No obligation • Quick response time
          </p>

        </div>
      </div>
    </section>
  );
};

export default CTA;
