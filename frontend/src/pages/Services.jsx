import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Shield, 
  Monitor, 
  Network, 
  Globe, 
  Server, 
  Database,
  Cloud,
  Lock,
  Zap,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const Services = () => {
  const mainServices = [
    {
      icon: Monitor,
      title: 'IT Support & Maintenance',
      description: 'Comprehensive technical support to keep your systems running at peak performance.',
      features: [
        'Remote & On-site Support',
        'Proactive System Monitoring',
        'Hardware Maintenance',
        'Software Updates',
        'Performance Optimization'
      ],
      price: 'From $199/month'
    },
    {
      icon: Shield,
      title: 'Cybersecurity Solutions',
      description: 'Advanced security measures to protect your business from evolving cyber threats.',
      features: [
        'Threat Detection & Response',
        'Firewall Management',
        'Security Audits',
        'Employee Training',
        'Compliance Management'
      ],
      price: 'From $299/month'
    },
    {
      icon: Network,
      title: 'Network Infrastructure',
      description: 'Design and implement robust network solutions for seamless connectivity.',
      features: [
        'Network Design & Setup',
        'WiFi Solutions',
        'VPN Configuration',
        'Network Optimization',
        'Bandwidth Management'
      ],
      price: 'Custom Quote'
    },
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom web applications and websites that drive business growth.',
      features: [
        'Responsive Web Design',
        'E-commerce Platforms',
        'Web Applications',
        'SEO Optimization',
        'Performance Monitoring'
      ],
      price: 'From $2,999'
    }
  ]

  const additionalServices = [
    {
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamless transition to cloud infrastructure with minimal downtime.'
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Secure data storage, backup, and recovery solutions.'
    },
    {
      icon: Server,
      title: 'Server Solutions',
      description: 'Enterprise-grade server setup and management services.'
    },
    {
      icon: Lock,
      title: 'Digital Forensics',
      description: 'Expert investigation and analysis of security incidents.'
    }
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
              <span className="holographic">ADVANCED</span>
              <br />
              <span className="text-white">IT SERVICES</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
              Comprehensive technology solutions designed to accelerate your business growth 
              and secure your digital future in Tasmania.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              CORE <span className="text-cyber-green text-glow">SERVICES</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {mainServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="cyber-card p-8 relative group"
              >
                {/* Service Icon & Header */}
                <div className="flex items-start space-x-4 mb-6">
                  <div className="p-4 bg-cyber-blue/10 border border-cyber-blue/30 clip-corner group-hover:bg-cyber-blue/20 transition-all">
                    <service.icon className="w-8 h-8 text-cyber-blue" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{service.title}</h3>
                    <div className="text-cyber-green font-semibold">{service.price}</div>
                  </div>
                </div>

                <p className="text-white/70 mb-6 leading-relaxed">{service.description}</p>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-cyber-green flex-shrink-0" />
                      <span className="text-white/80 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <Link
                  to="/contact"
                  className="cyber-btn w-full justify-center group/btn"
                >
                  GET QUOTE
                  <ArrowRight size={16} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </Link>

                {/* Decorative corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-cyber-blue/30 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              SPECIALIZED <span className="holographic">SOLUTIONS</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="cyber-card p-6 text-center group hover:scale-105 transition-all"
              >
                <div className="mb-4">
                  <div className="w-16 h-16 mx-auto bg-cyber-green/10 border border-cyber-green/30 clip-corner flex items-center justify-center group-hover:bg-cyber-green/20 transition-all">
                    <service.icon className="w-8 h-8 text-cyber-green" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-white/60 text-sm">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              OUR <span className="text-cyber-blue text-glow">PROCESS</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                step: '01', 
                title: 'ANALYZE', 
                description: 'We assess your current IT infrastructure and identify optimization opportunities.'
              },
              { 
                step: '02', 
                title: 'STRATEGIZE', 
                description: 'Custom solutions are designed to meet your specific business requirements.'
              },
              { 
                step: '03', 
                title: 'IMPLEMENT', 
                description: 'Expert deployment with minimal disruption to your business operations.'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 1 ? 0 : index === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="text-center relative"
              >
                <div className="text-6xl font-tech font-bold text-cyber-blue/20 mb-4">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                <p className="text-white/70">{item.description}</p>
                
                {index < 2 && (
                  <div className="hidden md:block absolute top-8 -right-4 w-8 h-px bg-cyber-blue/30">
                    <ArrowRight className="absolute -right-2 -top-2 w-4 h-4 text-cyber-blue/50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Support CTA */}
      <section className="py-24 bg-gradient-to-r from-red-900/20 to-orange-900/20">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <Zap className="w-16 h-16 text-red-400 mx-auto mb-6 animate-pulse-glow" />
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6 text-red-400">
              EMERGENCY SUPPORT
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Critical system failure? Our emergency response team is available 24/7
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+61362349999"
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold bg-red-600 border-red-600 hover:bg-red-700"
              >
                CALL NOW: +61 3 6234 9999
              </a>
              <Link
                to="/contact"
                className="cyber-btn px-8 py-4 text-lg font-semibold"
              >
                REQUEST CALLBACK
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="cyber-card p-12"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              READY TO <span className="holographic">UPGRADE</span>?
            </h2>
            <p className="text-xl text-white/70 mb-8">
              Get a free consultation and discover how we can transform your IT infrastructure
            </p>
            <Link
              to="/contact"
              className="cyber-btn-primary px-8 py-4 text-lg font-semibold group"
            >
              START YOUR PROJECT
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services