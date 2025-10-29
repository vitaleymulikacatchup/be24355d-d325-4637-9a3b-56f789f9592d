import React from 'react';
import { ArrowRight } from 'lucide-react';

const DeveloperTools = () => {
  return (
    <section className="py-20 bg-stripe-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-white">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Built for developers
            </h2>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Stripe was built with developers in mind. Our APIs are designed to be intuitive, well-documented, and easy to integrate.
            </p>
            
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-stripe-blue rounded-full mt-3"></div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">RESTful APIs</h3>
                  <p className="text-gray-300">Clean, predictable, and resource-oriented URLs with standard HTTP response codes.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-stripe-blue rounded-full mt-3"></div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Comprehensive documentation</h3>
                  <p className="text-gray-300">Detailed guides, code samples, and interactive examples to get you started quickly.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-stripe-blue rounded-full mt-3"></div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">Test mode</h3>
                  <p className="text-gray-300">Simulate transactions and test your integration without processing real payments.</p>
                </div>
              </div>
            </div>
            
            <button className="bg-stripe-blue text-white px-8 py-4 rounded-lg font-semibold hover:bg-opacity-90 transition-colors duration-200 flex items-center">
              View documentation
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          </div>

          {/* Right content - Code example */}
          <div className="relative">
            <div className="bg-gray-900 rounded-lg p-6 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="text-sm text-gray-400">payment-intent.js</div>
              </div>
              
              <div className="font-mono text-sm space-y-2">
                <div className="text-gray-400">// Create a payment intent</div>
                <div className="text-blue-400">const</div>
                <span className="text-white"> stripe = </span>
                <span className="text-yellow-400">require</span>
                <span className="text-white">(</span>
                <span className="text-green-400">'stripe'</span>
                <span className="text-white">)(</span>
                <span className="text-green-400">'sk_test_...'</span>
                <span className="text-white">);</span>
                
                <div className="mt-4">
                  <div className="text-blue-400">const</div>
                  <span className="text-white"> paymentIntent = </span>
                  <span className="text-blue-400">await</span>
                  <span className="text-white"> stripe.paymentIntents.</span>
                  <span className="text-yellow-400">create</span>
                  <span className="text-white">(&#123;</span>
                </div>
                
                <div className="ml-4 space-y-1">
                  <div>
                    <span className="text-red-400">amount</span>
                    <span className="text-white">: </span>
                    <span className="text-purple-400">2000</span>
                    <span className="text-white">,</span>
                  </div>
                  <div>
                    <span className="text-red-400">currency</span>
                    <span className="text-white">: </span>
                    <span className="text-green-400">'usd'</span>
                    <span className="text-white">,</span>
                  </div>
                  <div>
                    <span className="text-red-400">automatic_payment_methods</span>
                    <span className="text-white">: &#123;</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-red-400">enabled</span>
                    <span className="text-white">: </span>
                    <span className="text-purple-400">true</span>
                  </div>
                  <div>
                    <span className="text-white">&#125;,</span>
                  </div>
                </div>
                
                <div className="text-white">&#125;);</div>
              </div>
            </div>
            
            {/* Floating success indicator */}
            <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg flex items-center">
              <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
              Success
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeveloperTools;