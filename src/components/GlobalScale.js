import React from 'react';
import { ArrowRight } from 'lucide-react';

const GlobalScale = () => {
  const stats = [
    { number: '135+', label: 'Currencies supported' },
    { number: '45+', label: 'Countries supported' },
    { number: '99.99%', label: 'Uptime SLA' },
    { number: '500M+', label: 'API requests per day' }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-stripe-dark mb-6">
            Scale globally from day one
          </h2>
          <p className="text-xl text-stripe-gray max-w-3xl mx-auto">
            Stripe's infrastructure scales to support companies of all sizes, from startups to the world's largest enterprises.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-stripe-purple mb-2">
                {stat.number}
              </div>
              <div className="text-stripe-gray font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA section */}
        <div className="bg-gradient-to-r from-stripe-purple to-stripe-blue rounded-2xl p-8 lg:p-12 text-center text-white">
          <h3 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to get started?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Join millions of companies that trust Stripe to handle their payments.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-stripe-purple px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center justify-center">
              Start now
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-stripe-purple transition-colors duration-200">
              Contact sales
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GlobalScale;