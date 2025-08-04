import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <footer className="w-full bg-[#0f172a] text-gray-300 px-6 md:px-16 lg:px-24 xl:px-32 pt-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-gray-600/20 pb-10">
        {/* Logo and About */}
        <div>
          <div className="flex items-center gap-3">
            <img src={assets.logo} alt="BookMyCar Logo" className="h-10" />
            <span className="text-xl font-semibold text-white">BookMyCar</span>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-gray-400">
            BookMyCar simplifies your travel plans with reliable, affordable, and fast car rentals. From city rides to road trips, we’ve got your journey covered.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-5">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">Browse Cars</a></li>
            <li><a href="#" className="hover:text-white transition">List your Car</a></li>
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-5">Get in Touch</h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>📞 +1-212-456-7890</li>
            <li>📧 contact@bookmycar.com</li>
            <li>📍 Hyderabad</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="pt-6 pb-4 text-center text-sm text-gray-500">
        <p className="mb-2">
          Made with <span className="text-red-500">❤️</span> by Gapodi
        </p>
        <p className="text-xs text-gray-500">
          © 2025 BookMyCar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
