import React from 'react';
import { ArrowRight } from 'lucide-react';

const ProductSuite = () => {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-stripe-dark mb-6">
            A fully integrated suite of financial and commerce products
          </h2>
          <p className="text-xl text-stripe-gray max-w-3xl mx-auto">
            We built our advanced functionality so you don't have to. Accept payments, send payouts, and manage your business online.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Product cards */}
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-stripe-purple rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stripe-dark mb-2">Payments</h3>
                  <p className="text-stripe-gray mb-3">
                    Accept and optimize payments globally with a single integration.
                  </p>
                  <button className="text-stripe-purple font-medium flex items-center hover:text-stripe-purple hover:opacity-80 transition-colors duration-200">
                    Explore Payments
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-stripe-blue rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stripe-dark mb-2">Terminal</h3>
                  <p className="text-stripe-gray mb-3">
                    Build in-person payment experiences with flexible hardware and software.
                  </p>
                  <button className="text-stripe-purple font-medium flex items-center hover:text-stripe-purple hover:opacity-80 transition-colors duration-200">
                    Explore Terminal
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-stripe-orange rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stripe-dark mb-2">Connect</h3>
                  <p className="text-stripe-gray mb-3">
                    Everything platforms and marketplaces need to get sellers paid.
                  </p>
                  <button className="text-stripe-purple font-medium flex items-center hover:text-stripe-purple hover:opacity-80 transition-colors duration-200">
                    Explore Connect
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-stripe-pink rounded-lg flex items-center justify-center">
                  <div className="w-6 h-6 bg-white rounded"></div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-stripe-dark mb-2">Billing</h3>
                  <p className="text-stripe-gray mb-3">
                    Build and scale your recurring business model on Stripe.
                  </p>
                  <button className="text-stripe-purple font-medium flex items-center hover:text-stripe-purple hover:opacity-80 transition-colors duration-200">
                    Explore Billing
                    <ArrowRight className="ml-1 w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Visual representation */}
          <div className="relative">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-stripe-dark">Revenue overview</div>
                  <div className="text-sm text-stripe-gray">Last 30 days</div>
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-stripe-dark mb-1">$2.4M</div>
                    <div className="text-sm text-stripe-gray">Total volume</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-stripe-dark mb-1">12.5K</div>
                    <div className="text-sm text-stripe-gray">Transactions</div>
                  </div>
                </div>
                
                <div className="h-32 bg-gradient-to-r from-stripe-purple to-stripe-blue rounded-lg relative overflow-hidden">
                  <div className="absolute inset-0 bg-white bg-opacity-20">
                    <svg className="w-full h-full" viewBox="0 0 300 100">
                      <path d="M0,80 Q75,20 150,40 T300,30" stroke="white" strokeWidth="2" fill="none" opacity="0.8" />
                      <path d="M0,90 Q75,60 150,70 T300,50" stroke="white" strokeWidth="2" fill="none" opacity="0.6" />
                    </svg>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm">
                  <span className="text-stripe-gray">Jan</span>
                  <span className="text-stripe-gray">Feb</span>
                  <span className="text-stripe-gray">Mar</span>
                  <span className="text-stripe-gray">Apr</span>
                  <span className="text-stripe-gray">May</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductSuite;