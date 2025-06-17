
import React from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mercedes-Benz Logo */}
          <div className="flex items-center">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-800 to-gray-600 flex items-center justify-center mr-3">
              <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1" fill="none"/>
                <path d="M12 2 L12 12 L6 18 M12 12 L18 18 M12 12 L12 12" stroke="currentColor" strokeWidth="1.5" fill="none"/>
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-mercedes-charcoal">Mercedes-Benz</h1>
              <p className="text-sm text-mercedes-gray-medium">Collision Center</p>
            </div>
          </div>

          {/* CTA Button */}
          <Button 
            className="gradient-mercedes hover:opacity-90 transition-opacity duration-300"
            onClick={() => window.location.href = 'https://mbusa-cc.lovable.app/collision-center'}
          >
            Submit Your Application
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
