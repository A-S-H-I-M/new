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
  X,
  Quote,
  Users,
  Award,
  CheckCircle,
  ArrowRight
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
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo - Clickable to go home */}
            <button
              onClick={() => scrollToSection('home')}
              className="display-medium font-bold text-brand-primary hover:text-brand-active transition-colors duration-300 cursor-pointer"
            >
              {mockData.company.name}
            </button>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-10">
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
                  className={`body-medium font-medium transition-colors duration-300 hover:text-brand-primary relative ${
                    activeSection === item.id ? 'text-brand-primary' : 'text-text-secondary'
                  }`}
                >
                  {item.label}
                  {activeSection === item.id && (
                    <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-brand-primary"></div>
                  )}
                </button>
              ))}
            </nav>

            {/* CTA Button and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="btn-primary hidden sm:flex"
              >
                Get Started
              </Button>
              
              {/* Mobile Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden text-white p-2 hover:text-brand-primary transition-colors"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 border-t border-white/20 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-6">
              <nav className="flex flex-col space-y-6">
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
                    className={`body-medium font-medium text-left transition-colors duration-300 hover:text-brand-primary ${
                      activeSection === item.id ? 'text-brand-primary' : 'text-text-secondary'
                    }`}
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
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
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

      {/* About Section */}
      <section id="about" className="pad-xxlarge">
        <div className="dark-content-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="display-large mb-6">About TassieConnect</h2>
              <p className="body-large text-text-secondary mb-6">
                {mockData.company.description}
              </p>
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div>
                  <h4 className="heading-3 text-brand-primary mb-2">500+</h4>
                  <p className="body-small text-text-muted">Happy Clients</p>
                </div>
                <div>
                  <h4 className="heading-3 text-brand-primary mb-2">15+</h4>
                  <p className="body-small text-text-muted">Years Experience</p>
                </div>
                <div>
                  <h4 className="heading-3 text-brand-primary mb-2">99.9%</h4>
                  <p className="body-small text-text-muted">Uptime</p>
                </div>
                <div>
                  <h4 className="heading-3 text-brand-primary mb-2">24/7</h4>
                  <p className="body-small text-text-muted">Support</p>
                </div>
              </div>
              <Button className="btn-primary">
                <Users size={20} />
                Meet Our Team
              </Button>
            </div>
            <div className="bg-bg-secondary p-8 border border-border-subtle">
              <h3 className="heading-2 mb-6">Our Mission</h3>
              <p className="body-medium text-text-secondary mb-6">
                To empower Tasmania's businesses with cutting-edge technology solutions that drive growth, 
                enhance security, and deliver exceptional user experiences.
              </p>
              <div className="space-y-4">
                {mockData.certifications.map((cert, index) => (
                  <div key={index} className="flex items-center">
                    <Award size={20} className="text-brand-primary mr-3" />
                    <span className="body-small text-text-secondary">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="pad-xlarge bg-bg-secondary">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">What Our Clients Say</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Real feedback from businesses we've helped transform their IT infrastructure
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.testimonials.map((testimonial) => (
              <Card 
                key={testimonial.id} 
                className="bg-bg-primary border-border-subtle p-8 dark-hover"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote size={24} className="text-brand-primary mb-4" />
                <p className="body-medium text-text-secondary mb-6">
                  "{testimonial.content}"
                </p>
                <div>
                  <h4 className="heading-3">{testimonial.name}</h4>
                  <p className="body-small text-text-muted">{testimonial.role}</p>
                  <p className="body-small text-brand-primary">{testimonial.company}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="pad-xxlarge">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Success Stories</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Real-world examples of how we've transformed businesses through technology
            </p>
          </div>
          
          <div className="space-y-16">
            {mockData.caseStudies.map((study, index) => (
              <Card 
                key={study.id} 
                className="bg-bg-secondary border-border-subtle p-8 lg:p-12"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="heading-1 mb-4">{study.title}</h3>
                    <p className="body-medium text-brand-primary mb-6">{study.client}</p>
                    
                    <div className="mb-6">
                      <h4 className="heading-3 mb-3">Challenge</h4>
                      <p className="body-medium text-text-secondary">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="heading-3 mb-3">Solution</h4>
                      <p className="body-medium text-text-secondary">{study.solution}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="heading-3 mb-6">Results</h4>
                    <div className="space-y-4">
                      {study.results.map((result, idx) => (
                        <div key={idx} className="flex items-start">
                          <CheckCircle size={20} className="text-brand-primary mt-1 mr-3 flex-shrink-0" />
                          <p className="body-medium text-text-secondary">{result}</p>
                        </div>
                      ))}
                    </div>
                    <Button className="btn-primary mt-8">
                      View Full Case Study
                      <ArrowRight size={20} />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="pad-xlarge bg-bg-secondary">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Meet Our Expert Team</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Certified professionals dedicated to delivering exceptional IT solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.team.map((member) => (
              <Card 
                key={member.id} 
                className="bg-bg-primary border-border-subtle p-8 text-center dark-hover"
              >
                <div className="w-24 h-24 bg-brand-primary/10 border border-brand-primary/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Users size={32} className="text-brand-primary" />
                </div>
                <h3 className="heading-2 mb-2">{member.name}</h3>
                <p className="body-medium text-brand-primary mb-2">{member.role}</p>
                <p className="body-small text-text-muted mb-4">{member.experience} Experience</p>
                <p className="body-small text-text-secondary mb-6">{member.specialization}</p>
                <div className="space-y-2">
                  {member.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-center justify-center">
                      <Award size={16} className="text-brand-primary mr-2" />
                      <span className="body-small text-text-muted">{cert}</span>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pad-xxlarge">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">IT Support Plans</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Flexible IT support packages designed to meet your business needs and budget
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockData.pricing.map((plan, index) => (
              <Card 
                key={index} 
                className={`bg-bg-secondary border-border-subtle p-8 dark-hover relative ${
                  plan.popular ? 'border-brand-primary scale-105 tech-glow' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-brand-primary text-black px-4 py-2 text-sm font-semibold">
                      MOST POPULAR
                    </div>
                  </div>
                )}
                <div className="text-center mb-8">
                  <h3 className="heading-2 mb-2">{plan.plan}</h3>
                  <div className="heading-1 text-brand-primary mb-2">{plan.price}</div>
                  <p className="body-small text-text-muted">{plan.description}</p>
                </div>
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle size={20} className="text-brand-primary mt-1 mr-3 flex-shrink-0" />
                      <p className="body-small text-text-secondary">{feature}</p>
                    </div>
                  ))}
                </div>
                <Button className={plan.popular ? "btn-primary w-full" : "btn-secondary w-full"}>
                  {plan.price === "Custom Quote" ? "Contact Us" : "Get Started"}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Section */}
      <section className="pad-xlarge bg-bg-secondary">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">We Service All of Tasmania</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              On-site and remote IT support available across Tasmania's major centers
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {mockData.serviceAreas.map((area, index) => (
              <div 
                key={index} 
                className="bg-bg-primary border border-border-subtle p-4 text-center dark-hover"
              >
                <MapPin size={20} className="text-brand-primary mx-auto mb-2" />
                <p className="body-small text-text-secondary">{area}</p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <p className="body-medium text-text-secondary mb-6">
              Don't see your location? We provide remote support statewide and can arrange on-site visits.
            </p>
            <Button className="btn-primary">
              Check Service Availability
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="pad-xxlarge">
        <div className="dark-content-container">
          <div className="text-center mb-16">
            <h2 className="display-large mb-6">Get In Touch</h2>
            <p className="body-large text-text-secondary max-w-2xl mx-auto">
              Ready to transform your IT infrastructure? Contact us for a free consultation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="heading-2 mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <Phone size={24} className="text-brand-primary mr-4" />
                    <div>
                      <p className="body-medium text-text-primary">{mockData.contact.phone}</p>
                      <p className="body-small text-text-muted">Business Hours Support</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Mail size={24} className="text-brand-primary mr-4" />
                    <div>
                      <p className="body-medium text-text-primary">{mockData.contact.email}</p>
                      <p className="body-small text-text-muted">Email Us Anytime</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <MapPin size={24} className="text-brand-primary mr-4" />
                    <div>
                      <p className="body-medium text-text-primary">{mockData.contact.address}</p>
                      <p className="body-small text-text-muted">Visit Our Office</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Clock size={24} className="text-brand-primary mr-4" />
                    <div>
                      <p className="body-medium text-text-primary">{mockData.contact.hours}</p>
                      <p className="body-small text-text-muted">Operating Hours</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-red-900/20 border border-red-500/30 p-6">
                <h4 className="heading-3 text-red-400 mb-4">Emergency Support</h4>
                <p className="body-small text-text-secondary mb-4">
                  Critical system failure? Our emergency team is available 24/7.
                </p>
                <div className="space-y-2">
                  <p className="body-medium text-text-primary">{mockData.emergencySupport.phone}</p>
                  <p className="body-small text-text-muted">{mockData.emergencySupport.responseTime}</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-bg-secondary border-border-subtle p-8">
              <h3 className="heading-2 mb-6">Send us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="body-small text-text-secondary block mb-2">Full Name</label>
                    <input 
                      type="text" 
                      className="w-full p-3 bg-bg-primary border border-border-subtle text-text-primary focus:border-brand-primary focus:outline-none transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="body-small text-text-secondary block mb-2">Email Address</label>
                    <input 
                      type="email" 
                      className="w-full p-3 bg-bg-primary border border-border-subtle text-text-primary focus:border-brand-primary focus:outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="body-small text-text-secondary block mb-2">Service Interest</label>
                  <select className="w-full p-3 bg-bg-primary border border-border-subtle text-text-primary focus:border-brand-primary focus:outline-none transition-colors">
                    <option>Select a service</option>
                    <option>IT Support & Maintenance</option>
                    <option>Networking Solutions</option>
                    <option>Cybersecurity Services</option>
                    <option>Web Development</option>
                    <option>General Consultation</option>
                  </select>
                </div>
                <div>
                  <label className="body-small text-text-secondary block mb-2">Message</label>
                  <textarea 
                    rows={5}
                    className="w-full p-3 bg-bg-primary border border-border-subtle text-text-primary focus:border-brand-primary focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your IT needs..."
                  ></textarea>
                </div>
                <Button type="submit" className="btn-primary w-full">
                  Send Message
                  <ArrowRight size={20} />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-bg-primary border-t border-border-subtle pad-large">
        <div className="dark-content-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <h3 className="heading-2 text-brand-primary mb-6">{mockData.company.name}</h3>
              <p className="body-small text-text-secondary mb-6">
                {mockData.company.description}
              </p>
            </div>
            
            <div>
              <h4 className="heading-3 mb-4">Services</h4>
              <ul className="space-y-2">
                {mockData.services.map((service) => (
                  <li key={service.id}>
                    <a href="#" className="body-small text-text-muted hover:text-brand-primary transition-colors">
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="heading-3 mb-4">Contact</h4>
              <div className="space-y-2">
                <p className="body-small text-text-muted">{mockData.contact.phone}</p>
                <p className="body-small text-text-muted">{mockData.contact.email}</p>
                <p className="body-small text-text-muted">{mockData.contact.address}</p>
              </div>
            </div>
            
            <div>
              <h4 className="heading-3 mb-4">Service Areas</h4>
              <div className="grid grid-cols-2 gap-1">
                {mockData.serviceAreas.slice(0, 6).map((area, index) => (
                  <p key={index} className="body-small text-text-muted">{area}</p>
                ))}
              </div>
            </div>
          </div>
          
          <div className="border-t border-border-subtle pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="body-small text-text-muted">
                © 2024 {mockData.company.name}. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="body-small text-text-muted hover:text-brand-primary transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="body-small text-text-muted hover:text-brand-primary transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;