import React, { useState } from "react";
import scaleLogo from "../../assets/Scale AI logo.svg";
import { Menu, X, ArrowRight } from "lucide-react";
import ProductDropdown from "../ProductsSection/ProductDropdown"; // adjust path as needed

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProductsDropdownOpen, setProductsDropdownOpen] = useState(false);
  // Track hover state with ref to avoid flicker
  const hoverTimeout = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleProductsEnter = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    setProductsDropdownOpen(true);
  };

  const handleProductsLeave = () => {
    if (hoverTimeout.current) clearTimeout(hoverTimeout.current);
    hoverTimeout.current = setTimeout(
      () => setProductsDropdownOpen(false),
      120
    );
  };

  return (
    <header className="bg-black border-b border-gray-800 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 relative">
          {/* Logo */}
          <div className="flex items-center">
            <img src={scaleLogo} alt="Scale Logo" className="h-5 w-auto" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center pl-30 space-x-7 relative font-normal text-sm">
            <div
              className="relative group"
              onMouseEnter={handleProductsEnter}
              onMouseLeave={handleProductsLeave}
            >
              <button
                className="text-white hover:text-gray-300 transition-colors relative z-10 py-2"
                onClick={() => setProductsDropdownOpen((prev) => !prev)}
              >
                Products
              </button>
              <div className="absolute left-0 w-screen mt-3">
                <ProductDropdown
                  isVisible={isProductsDropdownOpen}
                  onClose={() => setProductsDropdownOpen(false)}
                  onMouseEnter={handleProductsEnter}
                  onMouseLeave={handleProductsLeave}
                />
              </div>
            </div>
            <a
              href="/ScaleDataEngine"
              className="text-white hover:text-gray-300 transition-colors"
            >
              Leaderboards
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors"
            >
              Enterprise
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors"
            >
              Government
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors"
            >
              Customers
            </a>
            <a
              href="#"
              className="text-white hover:text-gray-300 transition-colors"
            >
              Resources
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center text-sm space-x-4">
            <button className="bg-white text-black px-4 py-2 rounded-md hover:bg-gray-100 transition-colors font-medium flex items-center">
              Book a Demo
              <ArrowRight className="ml-2 h-3 w-3" />
            </button>
            <button className="text-white hover:text-gray-300  transition-colors">
              Log In
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-black border-t border-gray-800">
          <div className="px-4 py-4 space-y-4">
            <a href="#" className="block py-2 text-gray-300 hover:text-white">
              Products
            </a>
            <a
              href="#"
              className="block py-2 text-gray-300 hover:text-white"
            >
              Leaderboards
            </a>
            <a href="#" className="block py-2 text-gray-300 hover:text-white">
              Enterprise
            </a>
            <a href="#" className="block py-2 text-gray-300 hover:text-white">
              Government
            </a>
            <a href="#" className="block py-2 text-gray-300 hover:text-white">
              Customers
            </a>
            <a href="#" className="block py-2 text-gray-300 hover:text-white">
              Resources
            </a>
            <div className="pt-4 border-t border-gray-800 space-y-2">
              <button className="block w-full bg-white text-black py-2 rounded-md font-medium">
                Book a Demo →
              </button>
              <button className="block w-full text-left py-2 text-gray-300">
                Log In
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
