
import React, { useState } from 'react';
import { Menu, X, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Collision Center', href: '/collision-center' },
    { label: 'Dealership Info', href: '/dealership' },
    { label: 'Mercedes-Benz USA', href: '/mb-usa' },
  ];

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50 animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 gradient-mercedes rounded-full flex items-center justify-center">
              <Star className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-mercedes-charcoal">Mercedes-Benz</h1>
              <p className="text-sm text-mercedes-gray-medium">Collision Center</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-mercedes-charcoal hover:text-mercedes-blue transition-colors duration-300 font-medium relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-mercedes-blue transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
            <Button className="gradient-mercedes hover:opacity-90 transition-opacity duration-300">
              Schedule Service
            </Button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-mercedes-charcoal hover:text-mercedes-blue transition-colors duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-fade-in-up">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block px-3 py-2 text-mercedes-charcoal hover:text-mercedes-blue hover:bg-mercedes-gray-light transition-all duration-300 rounded-md"
                >
                  {item.label}
                </a>
              ))}
              <div className="px-3 py-2">
                <Button className="w-full gradient-mercedes hover:opacity-90 transition-opacity duration-300">
                  Schedule Service
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
