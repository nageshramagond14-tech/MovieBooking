import React from 'react';
import { Film } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-surface border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-6">
              <Film className="h-8 w-8 text-primary" />
              <span className="ml-2 text-2xl font-bold tracking-tighter text-white">
                Abcd <span className="text-primary font-light">FILMS</span>
              </span>
            </div>
            <p className="text-textSecondary text-sm leading-relaxed mb-6">
              Your ultimate destination for cinematic experiences. Book tickets, choose your seats, and enjoy the show in premium quality.
            </p>
            <div className="flex space-x-4">
              <span className="text-textSecondary hover:text-white transition cursor-pointer">Instagram</span>
              <span className="text-textSecondary hover:text-white transition cursor-pointer">Twitter</span>
              <span className="text-textSecondary hover:text-white transition cursor-pointer">Facebook</span>
            </div>
          </div>

          {/* Links cols */}
          <div>
            <h3 className="text-white font-semibold mb-6">Movies</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Now Showing</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Coming Soon</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Top Rated</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">IMAX Experiences</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6">Support</h3>
            <ul className="space-y-4">
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Help Center</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Terms of Service</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Privacy Policy</a></li>
              <li><a href="#" className="text-textSecondary hover:text-white text-sm transition">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6">Newsletter</h3>
            <p className="text-textSecondary text-sm mb-4">
              Subscribe to get latest updates on movies and exclusive offers.
            </p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Enter email" 
                className="bg-background border border-white/10 text-white text-sm rounded-l-md px-4 py-2 w-full focus:outline-none focus:border-primary transition"
              />
              <button 
                type="submit"
                className="bg-primary hover:bg-red-700 text-white px-4 py-2 rounded-r-md text-sm font-medium transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center">
          <p className="text-textSecondary text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Abcd FILMS. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <span className="text-textSecondary text-sm cursor-pointer hover:text-white">English</span>
            <span className="text-textSecondary text-sm">|</span>
            <span className="text-textSecondary text-sm cursor-pointer hover:text-white">USD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
