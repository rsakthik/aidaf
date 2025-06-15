
import React from 'react';
import { ArrowRight, Shield, Award, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'linear-gradient(rgba(15, 76, 117, 0.7), rgba(46, 134, 171, 0.7)), url("https://images.unsplash.com/photo-1649972904349-6e44c42644a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80")'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white animate-fade-in">
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Professional 
              <span className="block text-gradient bg-gradient-to-r from-mercedes-silver to-white bg-clip-text text-transparent">
                Mercedes-Benz
              </span>
              Collision Repair
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed animate-fade-in-delay-1">
              Restore your luxury vehicle to its original perfection with our certified technicians, 
              genuine parts, and state-of-the-art equipment. Excellence is our standard.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-delay-2">
              <Button size="lg" className="bg-white text-mercedes-blue hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Schedule Assessment
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-mercedes-blue transition-all duration-300">
                View Our Services
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-6 animate-fade-in-delay-3">
              <div className="text-center">
                <Shield className="w-8 h-8 text-mercedes-silver mx-auto mb-2" />
                <p className="text-sm text-gray-200">Certified</p>
                <p className="text-xs text-gray-300">Technicians</p>
              </div>
              <div className="text-center">
                <Award className="w-8 h-8 text-mercedes-silver mx-auto mb-2" />
                <p className="text-sm text-gray-200">Quality</p>
                <p className="text-xs text-gray-300">Guarantee</p>
              </div>
              <div className="text-center">
                <Wrench className="w-8 h-8 text-mercedes-silver mx-auto mb-2" />
                <p className="text-sm text-gray-200">Genuine</p>
                <p className="text-xs text-gray-300">Parts Only</p>
              </div>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="space-y-6 animate-fade-in-delay-2">
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <h3 className="text-xl font-semibold text-white mb-3">Free Estimates</h3>
              <p className="text-gray-200">Get a comprehensive assessment of your vehicle's damage at no cost.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <h3 className="text-xl font-semibold text-white mb-3">Insurance Assistance</h3>
              <p className="text-gray-200">We work directly with your insurance company to streamline the process.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-lg p-6 hover:bg-white/15 transition-all duration-300 transform hover:scale-105">
              <h3 className="text-xl font-semibold text-white mb-3">Luxury Loaner Vehicles</h3>
              <p className="text-gray-200">Continue your journey in style with our premium loaner vehicle program.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
