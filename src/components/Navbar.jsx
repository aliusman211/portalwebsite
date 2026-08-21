import React, { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full bg-[#16051F] py-4 px-6 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-white text-[30px] font-serif">
          Portal Paraiso
        </h1>

        {/* Desktop Menu */}
        <div className="hidden lg:flex">
          <ul className="flex items-center gap-10 bg-black rounded-xl px-6 py-2 ]">
            <li>
              <a
                href="#home"
                className="text-white font-semibold hover:text-[#6C5CE7] duration-300"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                className="text-[#B5B5B5] hover:text-white duration-300"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#features"
                className="text-[#B5B5B5] hover:text-white duration-300"
              >
                Features
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                className="text-[#B5B5B5] hover:text-white duration-300"
              >
                Pricing
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Button */}
        <a
          href="#contact"
          className="hidden lg:block bg-[#6C5CE7] text-white px-5 py-2 rounded-full hover:bg-[#5947db] duration-300"
        >
          Contact Us
        </a>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-black mt-4 rounded-xl">
          <ul className="flex flex-col items-center gap-6 py-6 text-white">

            <li>
              <a
                href="#home"
                onClick={() => setMenuOpen(false)}
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#about"
                onClick={() => setMenuOpen(false)}
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#features"
                onClick={() => setMenuOpen(false)}
              >
                Features
              </a>
            </li>

            <li>
              <a
                href="#pricing"
                onClick={() => setMenuOpen(false)}
              >
                Pricing
              </a>
            </li>

            <li>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="bg-[#6C5CE7] px-6 py-3 rounded-full"
              >
                Contact Us
              </a>
            </li>

          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;