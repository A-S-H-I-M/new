import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Award,
  Users,
  Target,
  Zap,
  Shield,
  Globe,
  ArrowRight,
  CheckCircle
} from 'lucide-react'

const About = () => {
  const stats = [
    { number: '15+', label: 'Years Experience', icon: Award },
    { number: '500+', label: 'Happy Clients', icon: Users },
    { number: '99.9%', label: 'Uptime Record', icon: Target },
    { number: '24/7', label: 'Support Available', icon: Zap }
  ]

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'We prioritize cybersecurity in every solution we implement, protecting your business from evolving threats.'
    },
    {
      icon: Users,
      title: 'Client Partnership',
      description: 'We build long-term relationships with our clients, becoming trusted technology advisors for their growth.'
    },
    {
      icon: Zap,
      title: 'Innovation Drive',
      description: 'Staying ahead of technology trends to deliver cutting-edge solutions that give you competitive advantages.'
    },
    {
      icon: Globe,
      title: 'Local Expertise',
      description: 'Deep understanding of Tasmania\'s business landscape with global technology best practices.'
    }
  ]

  const certifications = [
    'Microsoft Certified Partner',
    'Cisco Solutions Partner',
    'AWS Advanced Consulting Partner',
    'CompTIA Authorized Partner',
    'ISO 27001 Certified',
    'ACSC Essential 8 Compliant'
  ]

  const timeline = [
    {
      year: '2009',
      title: 'Founded',
      description: 'TassieConnect was established with a vision to transform IT services in Tasmania.'
    },
    {
      year: '2012',
      title: 'First Major Contract',
      description: 'Secured our first enterprise client, setting the foundation for growth.'
    },
    {
      year: '2015',
      title: 'Cybersecurity Focus',
      description: 'Expanded into specialized cybersecurity services as threats evolved.'
    },
    {
      year: '2018',
      title: 'Cloud Migration Leader',
      description: 'Became Tasmania\'s leading cloud migration and management provider.'
    },
    {
      year: '2021',
      title: 'Advanced Certifications',
      description: 'Achieved multiple industry certifications and security accreditations.'
    },
    {
      year: '2024',
      title: 'Future Ready',
      description: 'Leading Tasmania into the next generation of IT infrastructure.'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-5xl lg:text-7xl font-tech font-bold mb-8">
                <span className="holographic">PIONEERS</span>
                <br />
                <span className="text-white">OF IT</span>
                <br />
                <span className="text-cyber-green text-glow">EXCELLENCE</span>
              </h1>
              <p className="text-xl text-white/70 mb-8 leading-relaxed">
                For over 15 years, TassieConnect has been Tasmania's trusted technology partner, 
                delivering innovative IT solutions that drive business success and digital transformation.
              </p>
              <Link
                to="/contact"
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold group"
              >
                PARTNER WITH US
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="cyber-card p-8 relative overflow-hidden">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center">
                      <stat.icon className="w-8 h-8 text-cyber-blue mx-auto mb-2" />
                      <div className="text-3xl font-tech font-bold text-cyber-green mb-1">
                        {stat.number}
                      </div>
                      <div className="text-white/70 text-sm">{stat.label}</div>
                    </div>
                  ))}
                </div>
                
                {/* Tech decoration */}
                <div className="absolute top-0 right-0 w-20 h-20 border-t border-r border-cyber-blue/20"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-cyber-green/20"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-6xl font-tech font-bold mb-8">
              OUR <span className="holographic">MISSION</span>
            </h2>
            <p className="text-2xl text-white/80 leading-relaxed max-w-4xl mx-auto">
              "To empower Tasmania's businesses with cutting-edge technology solutions that drive growth, 
              enhance security, and deliver exceptional user experiences in an increasingly digital world."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              CORE <span className="text-cyber-blue text-glow">VALUES</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="cyber-card p-8 group"
              >
                <div className="flex items-start space-x-4">
                  <div className="p-4 bg-cyber-green/10 border border-cyber-green/30 clip-corner group-hover:bg-cyber-green/20 transition-all">
                    <value.icon className="w-8 h-8 text-cyber-green" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                    <p className="text-white/70 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              OUR <span className="holographic">JOURNEY</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              15+ years of innovation and growth
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-px bg-cyber-blue/30 hidden lg:block"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative flex items-start space-x-8"
                >
                  {/* Timeline dot */}
                  <div className="hidden lg:flex w-16 h-16 bg-cyber-blue/20 border-2 border-cyber-blue clip-corner items-center justify-center relative z-10">
                    <span className="text-cyber-blue font-tech font-bold text-sm">{item.year}</span>
                  </div>
                  
                  <div className="flex-1 cyber-card p-6">
                    <div className="flex items-center space-x-4 lg:hidden mb-4">
                      <div className="w-12 h-12 bg-cyber-blue/20 border border-cyber-blue clip-corner flex items-center justify-center">
                        <span className="text-cyber-blue font-tech font-bold text-xs">{item.year}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/70">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              INDUSTRY <span className="text-cyber-green text-glow">CERTIFICATIONS</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Recognized expertise backed by industry-leading certifications
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="cyber-card p-6 text-center group hover:scale-105 transition-all"
              >
                <Award className="w-12 h-12 text-cyber-blue mx-auto mb-4 group-hover:text-cyber-green transition-colors" />
                <h3 className="text-lg font-semibold text-white">{cert}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="cyber-card p-12"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              JOIN OUR <span className="holographic">SUCCESS</span> STORY
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Partner with Tasmania's leading IT experts and become part of our growing success story
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold group"
              >
                START YOUR JOURNEY
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/team"
                className="cyber-btn px-8 py-4 text-lg font-semibold"
              >
                MEET THE TEAM
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default About