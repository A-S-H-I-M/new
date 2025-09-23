import React, { useState, useEffect } from "react";
import { mockData } from "../mock";
import { 
  Monitor, 
  Network, 
  Shield, 
  Globe, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Star,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

const iconMap = {
  Monitor,
  Network, 
  Shield,
  Globe
};

const HomePage = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'testimonials', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="dark-container">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-white/20">
        <div className="dark-content-container">
          <div className="flex items-center justify-between py-4">
            <div className="display-medium font-bold text-brand-primary">
              {mockData.company.name}
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { id: 'home', label: 'Home' },
                { id: 'services', label: 'Services' },
                { id: 'about', label: 'About' },
                { id: 'testimonials', label: 'Testimonials' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`body-medium transition-colors duration-300 hover:text-brand-primary ${
                    activeSection === item.id ? 'text-brand-primary' : 'text-text-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                onClick={() => scrollToSection('contact')}
                className="btn-primary ml-4"
              >
                Get Started
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-white/20">
            <div className="dark-content-container py-4">
              <nav className="flex flex-col space-y-4">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'services', label: 'Services' },
                  { id: 'about', label: 'About' },
                  { id: 'testimonials', label: 'Testimonials' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="body-medium text-left text-text-muted hover:text-brand-primary transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
                <Button 
                  onClick={() => scrollToSection('contact')}
                  className="btn-primary w-full mt-4"
                >
                  Get Started
                </Button>
              </nav>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="dark-content-container text-center z-10">
          <div className="slide-up">
            <h1 className="display-huge mb-6 max-w-4xl mx-auto">
              {mockData.hero.headline}
            </h1>
            <p className="body-large mb-12 max-w-2xl mx-auto text-text-secondary">
              {mockData.hero.subheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="btn-primary dark-button-animate"
              >
                {mockData.hero.cta}
                <ChevronRight size={20} />
              </Button>
              <Button 
                onClick={() => scrollToSection('services')}
                className="btn-secondary dark-button-animate"
              >
                {mockData.hero.secondaryCta}
              </Button>
            </div>
          </div>
        </div>
        
        {/* Tech Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 grid-rows-8 h-full gap-px">
            {[...Array(96)].map((_, i) => (
              <div 
                key={i} 
                className="border border-brand-primary/20"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  animation: 'pulse-glow 3s ease-in-out infinite'
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="bg-gradient-to-r from-red-900/20 to-orange-900/20 border-y border-red-500/30">
        <div className="dark-content-container pad-large text-center">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="heading-2 text-red-400 mb-2">24/7 Emergency IT Support</h3>
              <p className="body-medium text-text-secondary">
                Critical system down? Call us anytime for immediate assistance.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Button className="btn-primary bg-red-600 hover:bg-red-700">
                <Phone size={20} />
                {mockData.emergencySupport.phone}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="pad-xxlarge">
        <div className="dark-content-container">
          <div className="text-center mb-20">
            <h2 className="display-large mb-6">Our IT Services</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Comprehensive technology solutions designed to accelerate your business growth
            </p>
          </div>
          
          <div className="dark-grid">
            {mockData.services.map((service, index) => {
              const IconComponent = iconMap[service.icon];
              return (
                <Card 
                  key={service.id} 
                  className="bg-bg-secondary border-border-subtle p-8 dark-hover slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-brand-primary/10 border border-brand-primary/20 mr-4">
                      <IconComponent size={32} className="text-brand-primary" />
                    </div>
                    <h3 className="heading-2">{service.title}</h3>
                  </div>
                  <p className="body-medium text-text-secondary mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center body-small text-text-secondary">
                        <ChevronRight size={16} className="text-brand-primary mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className="btn-secondary mt-6 w-full">
                    Learn More
                  </Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="pad-xlarge bg-bg-secondary">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Why Choose TassieConnect?</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Experience the difference of working with Tasmania's premier IT professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockData.whyChooseUs.map((reason, index) => (
              <div 
                key={index} 
                className="text-center slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-brand-primary/10 border border-brand-primary/20 mx-auto mb-4 flex items-center justify-center">
                  <div className="w-8 h-8 bg-brand-primary/20 tech-glow"></div>
                </div>
                <h3 className="heading-3 mb-3">{reason.title}</h3>
                <p className="body-small text-text-secondary">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Continue with remaining sections in next file... */}
    </div>
  );
};

export default HomePage;