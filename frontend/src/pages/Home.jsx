import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  Shield, 
  Zap, 
  Globe, 
  Monitor,
  Users,
  CheckCircle,
  Star
} from 'lucide-react'

const Home = () => {
  const features = [
    {
      icon: Shield,
      title: 'Advanced Cybersecurity',
      description: 'Protect your business with cutting-edge security solutions and threat monitoring.'
    },
    {
      icon: Monitor,
      title: '24/7 IT Support',
      description: 'Round-the-clock technical support to keep your systems running smoothly.'
    },
    {
      icon: Globe,
      title: 'Cloud Solutions',
      description: 'Scalable cloud infrastructure designed for modern business needs.'
    },
    {
      icon: Zap,
      title: 'Network Optimization',
      description: 'High-performance networking solutions for seamless connectivity.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Clients Served' },
    { number: '99.9%', label: 'Uptime Guarantee' },
    { number: '15+', label: 'Years Experience' },
    { number: '24/7', label: 'Support Available' }
  ]

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      company: 'Mitchell & Associates',
      role: 'CEO',
      content: 'TassieConnect transformed our IT infrastructure. Their proactive approach eliminated our downtime completely.',
      rating: 5
    },
    {
      name: 'David Chen',
      company: 'Tech Innovations',
      role: 'CTO',
      content: 'Outstanding cybersecurity implementation. We feel completely secure with their monitoring systems.',
      rating: 5
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-tech font-bold mb-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <span className="holographic">FUTURE</span>
              <br />
              <span className="text-white">OF IT</span>
              <br />
              <span className="text-cyber-green text-glow-strong">STARTS HERE</span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Advanced IT solutions for Tasmania's growing businesses. 
              Experience next-generation technology with human expertise.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Link to="/contact" className="cyber-btn-primary px-8 py-4 text-lg font-semibold group">
                GET STARTED
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="cyber-btn px-8 py-4 text-lg font-semibold">
                EXPLORE SERVICES
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Floating tech elements */}
        <motion.div
          className="absolute top-1/4 left-10 w-20 h-20 border border-cyber-blue/30 clip-corner"
          animate={{ rotate: 360, y: [-10, 10, -10] }}
          transition={{ rotate: { duration: 20, repeat: Infinity, ease: "linear" }, y: { duration: 4, repeat: Infinity } }}
        />
        <motion.div
          className="absolute bottom-1/4 right-10 w-16 h-16 border border-cyber-green/30"
          animate={{ rotate: -360, x: [-5, 5, -5] }}
          transition={{ rotate: { duration: 15, repeat: Infinity, ease: "linear" }, x: { duration: 3, repeat: Infinity } }}
        />
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-tech font-bold text-cyber-green mb-2 text-glow">
                  {stat.number}
                </div>
                <div className="text-white/70 text-sm lg:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-tech font-bold mb-6">
              <span className="holographic">CUTTING-EDGE</span> SOLUTIONS
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Comprehensive IT services designed to accelerate your digital transformation
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="cyber-card p-8 group"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-3 bg-cyber-blue/10 border border-cyber-blue/20 clip-corner group-hover:bg-cyber-blue/20 transition-all">
                    <feature.icon className="w-8 h-8 text-cyber-blue" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                    <p className="text-white/70 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-6xl font-tech font-bold mb-6">
              CLIENT <span className="text-cyber-green text-glow">SUCCESS</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Real results from businesses we've transformed
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="cyber-card p-8"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-white/80 text-lg mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-cyber-green/20 border border-cyber-green/40 clip-corner flex items-center justify-center">
                    <Users className="w-6 h-6 text-cyber-green" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-cyber-green text-sm">{testimonial.role}</div>
                    <div className="text-white/60 text-sm">{testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="cyber-card p-12 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
                READY TO <span className="holographic">TRANSFORM</span>?
              </h2>
              <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
                Join hundreds of businesses that trust TassieConnect for their IT infrastructure
              </p>
              <Link 
                to="/contact" 
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold group inline-flex items-center"
              >
                START YOUR TRANSFORMATION
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            {/* Background tech pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                <defs>
                  <pattern id="tech-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="1" fill="#00D4FF" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#tech-pattern)" />
              </svg>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home