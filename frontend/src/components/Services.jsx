import React from 'react';
import { Card, CardContent } from './ui/card';
import { Globe, Layout, Smartphone, Search, TrendingUp, Zap } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: Globe,
      title: 'Website Development',
      description: 'Custom websites built with modern technologies. Fast, secure, and scalable solutions tailored to your business needs.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Layout,
      title: 'Landing Page Design',
      description: 'High-converting landing pages that capture leads and drive sales. Optimized for performance and user experience.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native iOS and Android apps that engage users. Built with cutting-edge frameworks for optimal performance.',
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Rank higher on Google with our proven SEO strategies. Increase organic traffic and visibility.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: TrendingUp,
      title: 'Paid Ads (Google & Facebook)',
      description: 'Targeted advertising campaigns that deliver results. Maximize ROI with data-driven strategies.',
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      icon: Zap,
      title: 'Marketing Automation',
      description: 'Automate your marketing workflows and save time. Nurture leads and convert them into customers effortlessly.',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50'
    }
  ];

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-600">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive digital solutions to help your business thrive in the modern marketplace
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 cursor-pointer"
              >
                <CardContent className="p-8">
                  <div className={`${service.bgColor} w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <Icon className={`w-8 h-8 ${service.color}`} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
