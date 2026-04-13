import React from 'react';
import { Button } from './ui/button';
import { Gift, ArrowRight } from 'lucide-react';

export const FreeOffer = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6 w-fit">
                <Gift className="w-5 h-5 text-white" />
                <span className="text-white text-sm font-medium">Limited Time Offer</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                Get a Free Website or Marketing Analysis
              </h2>
              
              <p className="text-lg text-blue-100 mb-8 leading-relaxed">
                Discover hidden opportunities to improve your online presence. Our experts will analyze 
                your website and marketing strategies, providing actionable insights to boost your performance.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-white">Comprehensive website performance analysis</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-white">Marketing strategy evaluation</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-white">Personalized recommendations for growth</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-white/20 rounded-full p-1 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-white">Competitor analysis and benchmarking</span>
                </div>
              </div>

              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-6 text-lg group w-fit"
              >
                Claim Your Free Analysis
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="relative hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1646153114001-495dfb56506d"
                alt="Free Audit Offer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-900/20"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
