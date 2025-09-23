import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Zap, 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Github,
  Linkedin,
  Twitter
} from 'lucide-react'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: 'Services',
      links: [
        { label: 'IT Support', href: '/services' },
        { label: 'Cybersecurity', href: '/services' },
        { label: 'Networking', href: '/services' },
        { label: 'Web Development', href: '/services' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About Us', href: '/about' },
        { label: 'Our Team', href: '/team' },
        { label: 'Projects', href: '/projects' },
        { label: 'Contact', href: '/contact' }
      ]
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '#' },
        { label: 'Documentation', href: '#' },
        { label: 'Emergency Support', href: '/contact' },
        { label: 'System Status', href: '#' }
      ]
    }
  ]

  return (
    <footer className="relative bg-dark-surface/50 backdrop-blur-sm border-t border-cyber-blue/20 mt-20">
      {/* Tech accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyber-green to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Brand Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1"
          >
            <Link to="/" className="flex items-center space-x-2 group mb-6">
              <div className="relative">
                <Zap className="w-8 h-8 text-cyber-green animate-pulse-glow" />
                <div className="absolute inset-0 bg-cyber-green/20 rounded-full blur-md group-hover:blur-lg transition-all"></div>
              </div>
              <span className="text-2xl font-tech font-bold holographic">
                TassieConnect
              </span>
            </Link>
            
            <p className="text-white/70 mb-6 leading-relaxed">
              Advanced IT solutions for Tasmania's future. Empowering businesses with 
              cutting-edge technology and expert support.
            </p>

            {/* Contact Info */}
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3 text-white/60">
                <Phone size={16} className="text-cyber-blue" />
                <span>+61 3 6234 5678</span>
              </div>
              <div className="flex items-center space-x-3 text-white/60">
                <Mail size={16} className="text-cyber-blue" />
                <span>hello@tassieconnect.com.au</span>
              </div>
              <div className="flex items-center space-x-3 text-white/60">
                <MapPin size={16} className="text-cyber-blue" />
                <span>Hobart, Tasmania</span>
              </div>
              <div className="flex items-center space-x-3 text-white/60">
                <Clock size={16} className="text-cyber-blue" />
                <span>24/7 Emergency Support</span>
              </div>
            </div>
          </motion.div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * (index + 1) }}
            >
              <h3 className="text-white font-semibold mb-4 text-lg relative">
                {section.title}
                <div className="absolute -bottom-1 left-0 w-8 h-0.5 bg-cyber-green"></div>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-cyber-blue transition-colors duration-300 text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Emergency Support Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mt-12 p-6 bg-gradient-to-r from-red-900/20 to-orange-900/20 border border-red-500/30 clip-corner"
        >
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h4 className="text-red-400 font-semibold text-lg mb-2">24/7 Emergency IT Support</h4>
              <p className="text-white/70">
                Critical system failure? Our emergency response team is standing by.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <a
                href="tel:+61362349999"
                className="inline-flex items-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-6 py-3 clip-angle transition-all duration-300 font-medium"
              >
                <Phone size={18} />
                <span>EMERGENCY: +61 3 6234 9999</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-cyber-blue/20">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-white/50 text-sm">
              © {currentYear} TassieConnect. All rights reserved.
            </div>
            
            {/* Social Links */}
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-white/60 hover:text-cyber-blue transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-cyber-blue transition-colors duration-300"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="text-white/60 hover:text-cyber-blue transition-colors duration-300"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            </div>
            
            {/* Legal Links */}
            <div className="flex items-center space-x-6 text-sm text-white/50 mt-4 md:mt-0">
              <Link to="#" className="hover:text-cyber-blue transition-colors">
                Privacy Policy
              </Link>
              <Link to="#" className="hover:text-cyber-blue transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Tech decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-cyber-blue via-cyber-green to-cyber-purple opacity-50"></div>
    </footer>
  )
}

export default Footer