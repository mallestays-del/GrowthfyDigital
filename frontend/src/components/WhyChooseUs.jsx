import React from 'react';
import { Target, DollarSign, Rocket, Cog } from 'lucide-react';

export const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Target,
      title: 'Results-Driven Approach',
      description: 'We focus on measurable outcomes that impact your bottom line. Every strategy is designed to deliver tangible results.',
      gradient: 'from-blue-50 to-blue-100'
    },
    {
      icon: DollarSign,
      title: 'Affordable Pricing',
      description: 'Premium quality services at competitive prices. We believe great digital solutions should be accessible to all businesses.',
      gradient: 'from-green-50 to-green-100'
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Quick turnaround without compromising quality. We understand the importance of speed in the digital world.',
      gradient: 'from-purple-50 to-purple-100'
    },
    {
      icon: Cog,
      title: 'Automation-Based Solutions',
      description: 'Streamline your operations with smart automation. Save time and resources while scaling your business efficiently.',
      gradient: 'from-orange-50 to-orange-100'
    }
  ];

  return (
    <section id="why-us" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="text-blue-600">Us</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className={`bg-gradient-to-br ${reason.gradient} rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-200`}
              >
                <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center mb-6 shadow-md">
                  <Icon className="w-7 h-7 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{reason.title}</h3>
                <p className="text-gray-700 leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
