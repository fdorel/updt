import React from 'react';
import { FiArrowRight, FiDownload, FiGithub, FiLinkedin, FiCodepen } from 'react-icons/fi';

const Hero = () => {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-dark-base">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent-purple/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-cyan/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 0 0 L 50 0 M 0 0 L 0 50" fill="none" stroke="#8B5CF6" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="w-full md:w-3/5 text-center md:text-left animate-slide-up">
            <p className="text-accent-cyan font-medium mb-4 tracking-wider uppercase text-sm">
              Web Developer / Networking / <br/>Hardware Repair Specialist ✨
            </p>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-6">
              I craft<br />
              <span className="text-gradient">software work</span><br />
              <span className="text-gradient">and hardware repairs</span><br />
              that inspire
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto md:mx-0 mb-8 leading-relaxed"></p>

          

          {/* Social Links */}
          <div className="p-6 rounded-xl">
            <h3 className="font-semibold text-white mb-4"></h3>
            <div className="flex gap-4">
              {[
                { Icon: FiGithub, href: "https://github.com/fdorel" },
                { Icon: FiLinkedin, href: "https://www.linkedin.com/in/fdorel/" },
                { Icon: FiCodepen, href: "https://codepen.io/fdorel" }
              ].map(({ Icon, href }, index) => (
                <a
                  key={index}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full glass hover:bg-accent-purple/20 transition-all duration-300 cursor-pointer"
                >
                  <Icon className="text-gray-400 hover:text-white w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          </div>

          {/* Hero Image / Illustration */}
          <div className="w-full md:w-2/5 flex justify-center animate-fade-in">
            <div className="relative w-80 h-80 md:w-80 md:h-80 sm:w-80 sm:h-80 lg:w-[300px] lg:h-[300px] md:w-[280px] md:h-[280px]">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full border-2 border-accent-purple/30 animate-pulse-glow" />
              <div className="absolute -inset-4 rounded-full border border-accent-cyan/20 animate-spin" style={{ animationDuration: '20s' }} />
              
              {/* Profile image placeholder */}
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-accent-purple to-accent-cyan p-1">
                <img 
                  src=""
                  alt="Profile"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              {/* Floating elements */}
              <div className="absolute -top-4 -right-4 glass px-4 py-2 rounded-full animate-float">
                <span className="text-accent-purple text-xl font-bold">12+</span>
                <span className="text-gray-400 text-xl font-bold ml-1">Years of<br/>Experience</span>
              </div>
              
              <div className="absolute -bottom-4 -left-4 glass px-4 py-2 rounded-full animate-float" style={{ animationDelay: '1s' }}>
                <span className="text-accent-cyan text-xl font-bold">Multiple</span>
                <span className="text-gray-400 text-xl font-bold ml-1">IT<br/>Projects</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-accent-purple flex justify-center pt-2 cursor-pointer" onClick={() => scrollToSection('#about')}>
            <div className="w-2 h-2 bg-accent-purple rounded-full" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
