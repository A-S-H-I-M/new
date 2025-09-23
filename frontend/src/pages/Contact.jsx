import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Zap,
  Shield,
  MessageCircle
} from 'lucide-react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone Support',
      primary: '+61 3 6234 5678',
      secondary: 'Mon-Fri: 8:00 AM - 6:00 PM',
      description: 'Direct line to our support team'
    },
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'hello@tassieconnect.com.au',
      secondary: 'Response within 2 hours',
      description: 'Send us your questions anytime'
    },
    {
      icon: MapPin,
      title: 'Visit Our Office',
      primary: 'Level 2, 45 Collins Street',
      secondary: 'Hobart TAS 7000',
      description: 'Schedule an appointment'
    },
    {
      icon: Clock,
      title: 'Business Hours',
      primary: 'Mon-Fri: 8:00 AM - 6:00 PM',
      secondary: 'Emergency: 24/7 Available',
      description: 'We\'re here when you need us'
    }
  ]

  const serviceOptions = [
    'IT Support & Maintenance',
    'Cybersecurity Solutions',
    'Network Infrastructure',
    'Web Development',
    'Cloud Migration',
    'Emergency Support',
    'General Consultation'
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-7xl font-tech font-bold mb-8">
              <span className="holographic">GET IN</span>
              <br />
              <span className="text-white">TOUCH</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
              Ready to transform your IT infrastructure? Contact Tasmania's leading 
              technology experts for a free consultation and discover how we can help your business thrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Emergency Support Banner */}
      <section className="py-12 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-y border-red-500/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row items-center justify-between"
          >
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <Zap className="w-12 h-12 text-red-400 animate-pulse-glow" />
              <div>
                <h3 className="text-2xl font-bold text-red-400">24/7 Emergency Support</h3>
                <p className="text-white/70">Critical system failure? We respond within 2 hours</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+61362349999"
                className="cyber-btn-primary px-6 py-3 bg-red-600 border-red-600 hover:bg-red-700 group"
              >
                <Phone size={18} className="mr-2" />
                EMERGENCY: +61 3 6234 9999
              </a>
              <button className="cyber-btn px-6 py-3">
                REQUEST CALLBACK
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-3xl font-tech font-bold mb-8">
                  CONTACT <span className="text-cyber-green text-glow">INFO</span>
                </h2>
                
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="cyber-card p-6 group"
                    >
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-cyber-blue/10 border border-cyber-blue/30 clip-corner group-hover:bg-cyber-blue/20 transition-all">
                          <item.icon className="w-6 h-6 text-cyber-blue" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-semibold mb-1">{item.title}</h3>
                          <p className="text-cyber-green text-sm mb-1">{item.primary}</p>
                          <p className="text-white/60 text-sm mb-1">{item.secondary}</p>
                          <p className="text-white/50 text-xs">{item.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Office Hours */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="mt-8 cyber-card p-6"
                >
                  <h3 className="text-white font-semibold mb-4 flex items-center">
                    <Shield className="w-5 h-5 text-cyber-green mr-2" />
                    Service Areas
                  </h3>
                  <div className="grid grid-cols-2 gap-2 text-sm text-white/70">
                    {['Hobart', 'Launceston', 'Devonport', 'Burnie', 'Kingston', 'Glenorchy'].map((area, idx) => (
                      <div key={idx} className="flex items-center">
                        <CheckCircle className="w-3 h-3 text-cyber-green mr-2" />
                        {area}
                      </div>
                    ))}
                  </div>
                  <p className="text-white/50 text-xs mt-3">
                    + Remote support available statewide
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="cyber-card p-8"
              >
                {!isSubmitted ? (
                  <>
                    <div className="flex items-center space-x-3 mb-8">
                      <MessageCircle className="w-8 h-8 text-cyber-green" />
                      <h2 className="text-3xl font-tech font-bold text-white">
                        SEND MESSAGE
                      </h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Name & Email Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-white/70 text-sm font-medium mb-2">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full p-4 bg-dark-bg border border-cyber-blue/30 text-white focus:border-cyber-blue focus:outline-none transition-colors clip-angle"
                            placeholder="Your full name"
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm font-medium mb-2">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full p-4 bg-dark-bg border border-cyber-blue/30 text-white focus:border-cyber-blue focus:outline-none transition-colors clip-angle"
                            placeholder="your.email@example.com"
                          />
                        </div>
                      </div>

                      {/* Company & Service Row */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-white/70 text-sm font-medium mb-2">
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full p-4 bg-dark-bg border border-cyber-blue/30 text-white focus:border-cyber-blue focus:outline-none transition-colors clip-angle"
                            placeholder="Your company name"
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm font-medium mb-2">
                            Service Interest *
                          </label>
                          <select
                            name="service"
                            value={formData.service}
                            onChange={handleInputChange}
                            required
                            className="w-full p-4 bg-dark-bg border border-cyber-blue/30 text-white focus:border-cyber-blue focus:outline-none transition-colors clip-angle"
                          >
                            <option value="">Select a service</option>
                            {serviceOptions.map((service, idx) => (
                              <option key={idx} value={service}>{service}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">
                          Message *
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={6}
                          className="w-full p-4 bg-dark-bg border border-cyber-blue/30 text-white focus:border-cyber-blue focus:outline-none transition-colors resize-none clip-angle"
                          placeholder="Tell us about your IT needs, challenges, or project requirements..."
                        />
                      </div>

                      {/* Submit Button */}
                      <div className="flex items-center justify-between">
                        <p className="text-white/50 text-sm">
                          * Required fields. We'll respond within 2 hours during business hours.
                        </p>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="cyber-btn-primary px-8 py-4 font-semibold group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isSubmitting ? (
                            <>
                              <div className="cyber-spinner w-5 h-5 mr-2"></div>
                              SENDING...
                            </>
                          ) : (
                            <>
                              SEND MESSAGE
                              <Send size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                ) : (
                  /* Success Message */
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-12"
                  >
                    <CheckCircle className="w-16 h-16 text-cyber-green mx-auto mb-6 animate-pulse-glow" />
                    <h3 className="text-2xl font-bold text-white mb-4">MESSAGE SENT!</h3>
                    <p className="text-white/70 mb-6 max-w-md mx-auto">
                      Thank you for contacting us. Our team will review your message and 
                      respond within 2 hours during business hours.
                    </p>
                    <button
                      onClick={() => {
                        setIsSubmitted(false)
                        setFormData({
                          name: '', email: '', company: '', service: '', message: ''
                        })
                      }}
                      className="cyber-btn px-6 py-3"
                    >
                      SEND ANOTHER MESSAGE
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              QUICK <span className="holographic">ANSWERS</span>
            </h2>
            <p className="text-xl text-white/70">
              Common questions about our services and processes
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                question: 'How quickly can you respond to IT emergencies?',
                answer: 'Our emergency response team is available 24/7 and responds within 2 hours for critical issues.'
              },
              {
                question: 'Do you provide on-site support across Tasmania?',
                answer: 'Yes, we provide on-site support across all major Tasmanian centers, with remote support available statewide.'
              },
              {
                question: 'What industries do you specialize in?',
                answer: 'We serve all industries including healthcare, manufacturing, retail, education, and professional services.'
              },
              {
                question: 'Do you offer fixed-price project quotes?',
                answer: 'Yes, we provide detailed fixed-price quotes for projects after an initial consultation and requirements assessment.'
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="cyber-card p-6"
              >
                <h3 className="text-white font-semibold mb-3">{faq.question}</h3>
                <p className="text-white/70 text-sm">{faq.answer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact