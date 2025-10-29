import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSuite from './components/ProductSuite';
import Features from './components/Features';
import BusinessTypes from './components/BusinessTypes';
import DeveloperTools from './components/DeveloperTools';
import GlobalScale from './components/GlobalScale';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <ProductSuite />
      <Features />
      <BusinessTypes />
      <DeveloperTools />
      <GlobalScale />
      <Footer />
    </div>
  );
}

export default App;