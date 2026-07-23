import { useState } from 'react'
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import Gallery from './components/Gallery';
import ContactForm from './components/ContactForm';
import './App.css'


const App = () => {
  return (
    <div className="min-h-screen bg-dark-base">
      <Navbar />
      
      <main>
        <Hero />
        <AboutSkills />
        <Gallery />
        <ContactForm />
        
        {/* Footer */}
        <footer className="py-8 glass border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-400">
              {new Date().getFullYear()} About Me.
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default App;


