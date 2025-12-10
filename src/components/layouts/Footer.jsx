import { Link } from "react-router-dom";

// ---------------- ICONS (SVGs — no external libs required) ----------------

const Icon = ({ path }) => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={path} />
  </svg>
);

const icons = {
  facebook: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z",
  twitter: "M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0016 3a4.48 4.48 0 00-4.47 4.47c0 .35.04.7.12 1.03A12.94 12.94 0 013 4s-4 9 5 13a13.1 13.1 0 01-8 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
  linkedin:
    "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6z M2 9h4v12H2z M4 3a2 2 0 110 4 2 2 0 010-4",
  youtube:
    "M10 15l5.19-3L10 9v6z M21.8 8s-.2-1.43-.82-2.06a3 3 0 00-2.1-.83C16.18 5 12 5 12 5s-4.18 0-6.88.11a3 3 0 00-2.1.83C2.4 6.57 2.2 8 2.2 8S2 9.64 2 11.29v1.42C2 14.36 2.2 16 2.2 16s.2 1.43.82 2.06a3 3 0 002.1.83C7.82 19 12 19 12 19s4.18 0 6.88-.11a3 3 0 002.1-.83c.62-.63.82-2.06.82-2.06s.2-1.64.2-3.29v-1.42C22 9.64 21.8 8 21.8 8z",
  instagram:
    "M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm8 11a3 3 0 11-6 0 3 3 0 016 0zm3-5a1 1 0 11-2 0 1 1 0 012 0z",
  mail: "M4 4h16v16H4z M22 6l-10 7L2 6",
  phone:
    "M22 16.92V21a1 1 0 01-1.1 1A19.86 19.86 0 013 5.1 1 1 0 014 4h4.09A1 1 0 019.1 5a12.44 12.44 0 005.4 5.4 1 1 0 01.9 1v4.09a1 1 0 01-.48.85z",
  mapPin:
    "M12 21s-6-4.35-6-10a6 6 0 1112 0c0 5.65-6 10-6 10z M12 11a2 2 0 100-4 2 2 0 000 4z",
  send: "M22 2L11 13 M22 2L15 22l-4-9L2 9z",
};

// ---------------- FOOTER LINK DATA ----------------

const footerLinks = {
  equipment: [
    { label: "Drones", href: "/equipment/drones" },
    { label: "Payloads & Sensors", href: "/equipment/payloads" },
    { label: "Software", href: "/equipment/software" },
    { label: "Accessories", href: "/equipment/accessories" },
  ],
  services: [
    { label: "Inspections", href: "/services/inspections" },
    { label: "LiDAR Services", href: "/services/lidar" },
    { label: "Surveillance", href: "/services/surveillance" },
    { label: "Cargo Solutions", href: "/services/cargo" },
  ],
  industries: [
    { label: "Energy & Utilities", href: "/industries/energy" },
    { label: "Oil & Gas", href: "/industries/oil-gas" },
    { label: "Construction", href: "/industries/construction" },
    { label: "Public Safety", href: "/industries/public-safety" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "News", href: "/news" },
    { label: "Contact", href: "/contact" },
  ],
};

const socialIcons = [
  { key: "facebook", href: "#" },
  { key: "twitter", href: "#" },
  { key: "linkedin", href: "#" },
  { key: "youtube", href: "#" },
  { key: "instagram", href: "#" },
];

// ----------------------- COMPONENT -----------------------

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand + Newsletter */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl font-bold">V</span>
              </div>
              <span className="text-xl font-bold">Volatus Aerospace</span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your trusted partner for aerial intelligence solutions.
              Innovation. Reliability. Excellence in every mission.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <h4 className="text-sm font-semibold mb-3">Subscribe to our newsletter</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 text-gray-200 placeholder-gray-500"
                />
                <button className="p-2 rounded-md bg-blue-600 hover:bg-blue-700 cursor-pointer">
                  <Icon path={icons.send} />
                </button>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socialIcons.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <Icon path={icons[item.key]} />
                </a>
              ))}
            </div>
          </div>

          {/* EQUIPMENT */}
          <FooterColumn title="Equipment" links={footerLinks.equipment} />

          {/* SERVICES */}
          <FooterColumn title="Services" links={footerLinks.services} />

          {/* INDUSTRIES */}
          <FooterColumn title="Industries" links={footerLinks.industries} />

          {/* CONTACT SECTION */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Contact</h4>

            <FooterContact icon={icons.phone} text="1-833-865-2887" />
            <FooterContact icon={icons.mail} text="info@volatus.com" />
            <FooterContact
              icon={icons.mapPin}
              text={
                <>
                  123 Aerospace Drive <br />
                  Ottawa, ON K1A 0B1 <br />
                  Canada
                </>
              }
            />
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Volatus Aerospace. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm mt-4 md:mt-0">
            <FooterBottomLink href="/privacy" label="Privacy Policy" />
            <FooterBottomLink href="/terms" label="Terms of Service" />
            <FooterBottomLink href="/cookies" label="Cookie Policy" />
          </div>
        </div>
      </div>
    </footer>
  );
}

// -------------------- SMALL COMPONENTS --------------------

function FooterColumn({ title, links }) {
  return (
    <div>
      <h4 className="text-sm font-semibold mb-4">{title}</h4>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.label}>
            <Link
              to={link.href}
              className="text-sm text-gray-400 hover:text-blue-400 transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterContact({ icon, text }) {
  return (
    <div className="flex items-start gap-3 mb-4">
      <Icon path={icon} />
      <p className="text-sm text-gray-400">{text}</p>
    </div>
  );
}

function FooterBottomLink({ href, label }) {
  return (
    <Link
      to={href}
      className="text-gray-400 hover:text-blue-400 transition-colors"
    >
      {label}
    </Link>
  );
}
