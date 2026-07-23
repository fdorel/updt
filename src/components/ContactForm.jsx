import React, { useState } from 'react';
import { FiSend, FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiCodepen } from 'react-icons/fi';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
    
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-dark-base">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent-cyan font-medium mb-2 tracking-wider uppercase text-sm">
            Get in touch
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Let's <span className="text-gradient">talk</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Whether you have a question, a project idea, or just want to say hello, feel free to reach out. I'm always open to discussing new opportunities, collaborations, or just a friendly chat.
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="md:col-span-1 space-y-6">
            {/* Email */}
            <div className="glass p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent-purple/20 rounded-full flex items-center justify-center">
                  <FiMail className="text-accent-purple w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Email</h3>
                  <p className="text-gray-400"></p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="glass p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-accent-cyan/20 rounded-full flex items-center justify-center">
                  <FiPhone className="text-accent-cyan w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Phone</h3>
                  <p className="text-gray-400"></p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="glass p-6 rounded-xl hover:scale-[1.02] transition-transform duration-300 cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-pink-500/20 rounded-full flex items-center justify-center">
                  <FiMapPin className="text-pink-500 w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Location</h3>
                  <p className="text-gray-400"></p>
                </div>
              </div>
            </div>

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

          {/* Contact Form */}
          <div className="md:col-span-2">
            <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl">
              {submitted && (
                <div className="mb-6 p-4 bg-accent-green/10 border border-accent-green rounded-lg text-accent-green animate-fade-in">
                  ✓ Message sent successfully! I'll get back to you soon.
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder=""
                    className="w-full px-4 py-3 bg-dark-elevated border border-dark-border rounded-lg text-white placeholder-gray-500 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 outline-none"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder=""
                    className="w-full px-4 py-3 bg-dark-elevated border border-dark-border rounded-lg text-white placeholder-gray-500 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 outline-none"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="mb-6">
                <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder=""
                  className="w-full px-4 py-3 bg-dark-elevated border border-dark-border rounded-lg text-white placeholder-gray-500 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 outline-none"
                />
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder=""
                  className="w-full px-4 py-3 bg-dark-elevated border border-dark-border rounded-lg text-white placeholder-gray-500 focus:border-accent-purple focus:ring-1 focus:ring-accent-purple/20 transition-all duration-300 outline-none resize-vertical"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full px-8 py-4 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-lg text-white font-semibold transition-all duration-300 hover:scale-[1.02] cursor-pointer btn-ripple ${
                  isSubmitting ? 'opacity-75 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="loading-spinner w-4 h-4" />
                    Sending...
                  </div>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    Send Message
                    <FiSend className="w-5 h-5" />
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
