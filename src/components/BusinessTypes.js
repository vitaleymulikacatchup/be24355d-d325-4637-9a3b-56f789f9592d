import React from 'react';
import { ArrowRight, ShoppingCart, Users, Globe, Zap } from 'lucide-react';

const BusinessTypes = () => {
  const businessTypes = [
    {
      icon: ShoppingCart,
      title: 'Ecommerce',
      description: 'Build your online store with optimized checkout experiences.',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      title: 'SaaS platforms',
      description: 'Monetize your software with flexible billing and subscription management.',
      color: 'bg-green-500'
    },
    {
      icon: Globe,
      title: 'Marketplaces',
      description: 'Connect buyers and sellers with multi-party payment flows.',
      color: 'bg-purple-500'
    },
    {
      icon: Zap,
      title: 'Creator economy',
      description: 'Help creators monetize their content and build sustainable businesses.',
      color: 'bg-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-stripe-dark mb-6">
            Built for every business model
          </h2>
          <p className="text-xl text-stripe-gray max-w-3xl mx-auto">
            Whether you're a startup or a Fortune 500 company, we have the tools to help you grow your revenue.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {businessTypes.map((type, index) => {
            const IconComponent = type.icon;
            return (
              <div key={index} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200 group">
                <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-stripe-dark mb-3">
                  {type.title}
                </h3>
                <p className="text-stripe-gray mb-4 leading-relaxed">
                  {type.description}
                </p>
                <button className="text-stripe-purple font-medium flex items-center hover:text-stripe-purple hover:opacity-80 transition-colors duration-200">
                  Learn more
                  <ArrowRight className="ml-1 w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BusinessTypes;