import React from "react";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 py-6 shadow-inner">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Logo / Title */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            🛒 E-Commerce Admin
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Manage your store with ease.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-6 text-sm">
          <a href="#" className="hover:text-cyan-400 transition">
            Home
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Products
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            About
          </a>
          <a href="#" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>

        {/* Copyright */}
        <div className="text-sm text-gray-400 text-center md:text-right">
          © {new Date().getFullYear()} E-Commerce Management System
          <br />
          <span className="text-cyan-400">
            Designed with ❤️ using React & Tailwind CSS
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;