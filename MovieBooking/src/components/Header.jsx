import React, { useState } from 'react';
import { Film, Search, Menu, X, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 transition-all duration-300 bg-background/90 backdrop-blur-md border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Film className="h-8 w-8 text-primary" />
            <span className="ml-2 text-2xl font-bold tracking-tighter text-white">
              Abcd <span className="text-primary font-light">FILMS</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-textSecondary hover:text-white transition-colors">Now Showing</a>
            <a href="#" className="text-textSecondary hover:text-white transition-colors">Coming Soon</a>
            <a href="#" className="text-textSecondary hover:text-white transition-colors">Cinemas</a>
            <a href="#" className="text-textSecondary hover:text-white transition-colors">Offers</a>
          </nav>

          {/* Right Icons */}
          <div className="hidden md:flex items-center space-x-6">
            <button className="text-textSecondary hover:text-white transition">
              <Search className="h-5 w-5" />
            </button>
            <button className="flex items-center space-x-2 text-textSecondary hover:text-white transition">
              <User className="h-5 w-5" />
              <span className="text-sm font-medium">Log In</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-textSecondary hover:text-white focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-surface border-b border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#" className="block px-3 py-2 text-base font-medium text-white bg-white/5 rounded-md">Now Showing</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-textSecondary hover:text-white hover:bg-white/5 rounded-md transition">Coming Soon</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-textSecondary hover:text-white hover:bg-white/5 rounded-md transition">Cinemas</a>
            <a href="#" className="block px-3 py-2 text-base font-medium text-textSecondary hover:text-white hover:bg-white/5 rounded-md transition">Offers</a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
