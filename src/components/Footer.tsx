
import React from 'react';
import { Star, Phone, MapPin, Clock, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-mercedes-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 gradient-mercedes rounded-full flex items-center justify-center">
                <Star className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Mercedes-Benz</h2>
                <p className="text-mercedes-silver">Collision Center</p>
              </div>
            </div>
            <p className="text-mercedes-silver leading-relaxed mb-6">
              Professional collision repair services for Mercedes-Benz vehicles with certified technicians, 
              genuine parts, and state-of-the-art equipment. Your luxury vehicle deserves nothing less than 
              the best care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-mercedes-silver hover:text-white transition-colors duration-300">
                Facebook
              </a>
              <a href="#" className="text-mercedes-silver hover:text-white transition-colors duration-300">
                Instagram
              </a>
              <a href="#" className="text-mercedes-silver hover:text-white transition-colors duration-300">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Information</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-mercedes-blue" />
                <span className="text-mercedes-silver">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-mercedes-blue" />
                <span className="text-mercedes-silver">service@mbcollision.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-mercedes-blue" />
                <span className="text-mercedes-silver">
                  123 Luxury Lane<br />
                  Beverly Hills, CA 90210
                </span>
              </div>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Service Hours</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-mercedes-blue" />
                <div className="text-mercedes-silver">
                  <p>Mon - Fri: 7:00 AM - 6:00 PM</p>
                  <p>Saturday: 8:00 AM - 4:00 PM</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-mercedes-silver/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-mercedes-silver text-sm">
              © 2024 Mercedes-Benz Collision Center. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-mercedes-silver hover:text-white text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-mercedes-silver hover:text-white text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-mercedes-silver hover:text-white text-sm transition-colors duration-300">
                Warranty
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
