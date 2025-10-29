import React from 'react';
import { Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: 'Products',
      links: [
        'Payments',
        'Terminal',
        'Connect',
        'Billing',
        'Invoicing',
        'Tax',
        'Sigma',
        'Atlas',
        'Radar',
        'Issuing',
        'Treasury'
      ]
    },
    {
      title: 'Use cases',
      links: [
        'Ecommerce',
        'SaaS',
        'Marketplaces',
        'Embedded finance',
        'Creator economy',
        'Crypto',
        'B2B payments'
      ]
    },
    {
      title: 'Developers',
      links: [
        'Documentation',
        'API reference',
        'API status',
        'API changelog',
        'Build a Stripe app'
      ]
    },
    {
      title: 'Resources',
      links: [
        'Guides',
        'Customer stories',
        'Blog',
        'Annual conference',
        'Contact',
        'Help & support'
      ]
    },
    {
      title: 'Company',
      links: [
        'About',
        'Customers',
        'Enterprise',
        'Partners',
        'Jobs',
        'Newsroom',
        'Privacy & terms'
      ]
    }
  ];

  return (
    <footer className="bg-stripe-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Logo and description */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold mb-4">stripe</div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Financial infrastructure for the internet
            </p>
          </div>

          {/* Footer sections */}
          {footerSections.map((section, index) => (
            <div key={index} className="lg:col-span-1">
              <h3 className="font-semibold mb-4 text-gray-300">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Copyright */}
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © 2024 Stripe, Inc.
            </div>

            {/* Social links */}
            <div className="flex space-x-6">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-200"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;