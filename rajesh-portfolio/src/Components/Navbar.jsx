import { useState } from "react";
import { Menu, X } from "react-feather";

const links = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Certificates",
  "Contact",
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const resumeUrl = "/Mudavath%20Rajesh%20Naik.pdf";

  return (
    <header className="fixed top-0 left-0 w-full nav-glass shadow-sm z-50">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
  <span className="text-blue-600">Mudavath</span>
  <span className="text-slate-900">.Rajesh Naik</span>
</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          {links.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="hover:text-blue-600 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <a
          href={resumeUrl}
          download="Mudavath Rajesh Naik.pdf"
          className="hidden md:block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Resume
        </a>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block px-6 py-4 border-b hover:bg-gray-100"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;