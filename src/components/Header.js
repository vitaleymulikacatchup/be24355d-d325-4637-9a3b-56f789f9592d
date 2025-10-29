import React, { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'Products', hasDropdown: true },
    { name: 'Solutions', hasDropdown: true },
    { name: 'Developers', hasDropdown: true },
    { name: 'Resources', hasDropdown: true },
    { name: 'Pricing', hasDropdown: false }
  ];

  return (
    <header className="bg-stripe-gradient relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-white text-2xl font-bold">
              stripe
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                <button className="flex items-center text-white hover:text-gray-200 transition-colors duration-200 font-medium">
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className="ml-1 w-4 h-4" />
                  )}
                </button>
              </div>
            ))}
          </nav>

          {/* Right side buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="text-white hover:text-gray-200 transition-colors duration-200 font-medium">
              Sign in
            </button>
            <button className="bg-white text-stripe-purple px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
              Contact sales
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-white border-opacity-20">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  className="flex items-center justify-between text-white hover:text-gray-200 transition-colors duration-200 font-medium text-left"
                >
                  {item.name}
                  {item.hasDropdown && (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
              ))}
              <div className="pt-4 border-t border-white border-opacity-20">
                <button className="block w-full text-left text-white hover:text-gray-200 transition-colors duration-200 font-medium mb-4">
                  Sign in
                </button>
                <button className="bg-white text-stripe-purple px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
                  Contact sales
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;