import { useState } from "react";
import { Link } from "react-router-dom";

// Icons (SVGs, lightweight & framework free)
const Chevron = ({ open }) => (
  <svg
    className={`w-4 h-4 ml-1 transition-transform duration-200 ${
      open ? "rotate-180" : ""
    }`}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const MenuIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

const CloseIcon = () => (
  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Menu data — clean & scalable
const NAV_ITEMS = [
  {
    label: "Equipment",
    items: [
      { label: "Drones", desc: "Enterprise & commercial UAVs", href: "/equipment/drones" },
      { label: "Payloads & Sensors", desc: "Thermal, LiDAR, multispectral", href: "/equipment/payloads" },
      { label: "Software Solutions", desc: "Data processing & analytics", href: "/equipment/software" },
      { label: "Accessories", desc: "Batteries, chargers, docks", href: "/equipment/accessories" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "Drone Inspections", desc: "Asset inspection & surveying", href: "/services/inspections" },
      { label: "LiDAR Services", desc: "3D mapping & modeling", href: "/services/lidar" },
      { label: "Aerial Surveillance", desc: "Monitoring & security", href: "/services/surveillance" },
      { label: "Cargo & Logistics", desc: "Remote delivery solutions", href: "/services/cargo" },
    ],
  },
  {
    label: "Academy",
    items: [
      { label: "Pilot Training", desc: "Certification programs", href: "/academy/pilot" },
      { label: "Specialist Courses", desc: "Thermography, LiDAR, mapping", href: "/academy/specialist" },
      { label: "Corporate Training", desc: "Custom enterprise programs", href: "/academy/corporate" },
    ],
  },
  {
    label: "Industries",
    items: [
      { label: "Energy & Utilities", href: "/industries/energy" },
      { label: "Oil & Gas", href: "/industries/oil-gas" },
      { label: "Construction", href: "/industries/construction" },
      { label: "Public Safety", href: "/industries/public-safety" },
      { label: "Agriculture", href: "/industries/agriculture" },
      { label: "Mining", href: "/industries/mining" },
    ],
  },
  {
    label: "About",
    items: [
      { label: "About Us", desc: "Our mission & story", href: "/about" },
      { label: "News & Updates", desc: "Latest company news", href: "/news" },
      { label: "Careers", desc: "Join our team", href: "/careers" },
      { label: "Contact", desc: "Get in touch", href: "/contact" },
    ],
  },
];

export default function Navbar() {
  const [openMenu, setOpenMenu] = useState("");
  const [mobile, setMobile] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white/70 backdrop-blur-lg border-b border-gray-200 z-50 h-19">
      <div className="max-w-7xl mx-auto px-6">
        <nav className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">V</span>
            </div>
            <span className="text-xl font-bold text-gray-900 hidden sm:block">Volatus</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((nav) => (
              <li
                key={nav.label}
                className="relative group"
                onMouseEnter={() => setOpenMenu(nav.label)}
                onMouseLeave={() => setOpenMenu("")}
              >
                <button className="flex items-center gap-1 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200/60 hover:text-gray-900 rounded-md transition">
                  {nav.label}
                  <Chevron open={openMenu === nav.label} />
                </button>

                {/* Dropdown */}
                {nav.items && (
                  <div
                    className={`absolute left-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 p-2 transition-all duration-200
                      ${openMenu === nav.label ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"}
                    `}
                  >
                    {nav.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.href}
                        className="block px-4 py-3 rounded-md hover:bg-gray-100 transition"
                      >
                        <span className="block text-sm font-semibold text-gray-900">{item.label}</span>
                        {item.desc && (
                          <span className="block text-xs text-gray-500 mt-1">{item.desc}</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA + Phone */}
          <div className="hidden lg:flex items-center gap-6">
            <button className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium cursor-pointer">
              Get a Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="lg:hidden" onClick={() => setMobile(!mobile)}>
            {mobile ? <CloseIcon /> : <MenuIcon />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      {mobile && (
        <div className="lg:hidden bg-white border-t border-gray-200 px-6 py-4 space-y-3">
          {NAV_ITEMS.map((nav) => (
            <div key={nav.label}>
              <button
                className="w-full flex items-center justify-between py-3 px-4 bg-gray-100 rounded-md font-semibold text-gray-900"
                onClick={() => setOpenMenu(openMenu === nav.label ? "" : nav.label)}
              >
                {nav.label}
                <Chevron open={openMenu === nav.label} />
              </button>

              {openMenu === nav.label && (
                <div className="pl-6 mt-2 space-y-2">
                  {nav.items?.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="block py-1 text-gray-600 hover:text-gray-900 transition"
                      onClick={() => setMobile(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg font-medium">
            Get a Quote
          </button>
        </div>
      )}
    </header>
  );
}
