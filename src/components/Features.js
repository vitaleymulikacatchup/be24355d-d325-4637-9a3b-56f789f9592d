import React from 'react';
import { Globe, Shield, Zap, TrendingUp } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Globe,
      title: 'Global scale',
      description: 'Support for 135+ currencies and 45+ countries with local payment methods.'
    },
    {
      icon: Shield,
      title: 'Enterprise-grade security',
      description: 'Best-in-class fraud protection and compliance with the highest security standards.'
    },
    {
      icon: Zap,
      title: 'Developer-first',
      description: 'Flexible APIs and SDKs that integrate seamlessly with your existing systems.'
    },
    {
      icon: TrendingUp,
      title: 'Revenue optimization',
      description: 'Machine learning-powered tools to increase authorization rates and reduce costs.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-stripe-dark mb-6">
            Why Stripe?
          </h2>
          <p className="text-xl text-stripe-gray max-w-3xl mx-auto">
            We've built the most advanced payment infrastructure in the world. Here's why millions of companies choose Stripe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-stripe-purple bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-opacity-20 transition-colors duration-200">
                  <IconComponent className="w-8 h-8 text-stripe-purple" />
                </div>
                <h3 className="text-xl font-semibold text-stripe-dark mb-4">
                  {feature.title}
                </h3>
                <p className="text-stripe-gray leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;