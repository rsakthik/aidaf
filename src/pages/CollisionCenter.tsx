
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const CollisionCenter = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl font-bold text-mercedes-charcoal mb-4">
              Collision Center Information
            </h1>
            <p className="text-xl text-mercedes-gray-medium max-w-3xl mx-auto">
              Detailed information about our collision center services, certifications, and capabilities.
            </p>
          </div>
          
          <div className="mt-16 bg-white rounded-lg shadow-lg p-8 animate-fade-in-delay-1">
            <h2 className="text-2xl font-semibold text-mercedes-charcoal mb-4">
              Coming Soon
            </h2>
            <p className="text-mercedes-gray-medium">
              This page will contain comprehensive information about our collision center facilities, 
              certification details, equipment specifications, and service capabilities.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CollisionCenter;
