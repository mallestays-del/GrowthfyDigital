import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const About = () => {
  const highlights = [
    'Expert team with 10+ years of experience',
    'Cutting-edge technology and tools',
    'Data-driven approach to growth',
    'End-to-end digital transformation'
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About <span className="text-blue-600">Growthify Digital</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              We are a full-service digital agency committed to helping businesses grow online through 
              innovative technology and strategic automation. Our mission is to empower companies with 
              the digital tools they need to succeed in today's competitive landscape.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              From custom websites and mobile apps to comprehensive marketing strategies, we deliver 
              solutions that drive real results. We combine creativity with technical expertise to 
              build digital experiences that engage, convert, and scale.
            </p>
            <div className="space-y-3">
              {highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700">{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1606857521015-7f9fcf423740"
                alt="Team working together"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-xl shadow-xl max-w-xs">
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-blue-100">Years of Excellence in Digital Innovation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
