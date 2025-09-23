import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  ExternalLink,
  Calendar,
  Users,
  CheckCircle,
  ArrowRight,
  Shield,
  Network,
  Globe,
  Database,
  Cloud,
  Monitor
} from 'lucide-react'

const Projects = () => {
  const featuredProjects = [
    {
      id: 1,
      title: 'Digital Transformation - Tasmania Retail Chain',
      client: 'Major Retail Group',
      category: 'Cloud Migration',
      duration: '6 months',
      teamSize: '8 specialists',
      status: 'Completed',
      icon: Cloud,
      color: 'cyber-blue',
      challenge: 'Outdated POS systems and poor network connectivity affecting sales and customer experience across 15 retail locations.',
      solution: 'Complete infrastructure overhaul with cloud-based POS implementation, fiber network deployment, and staff training program.',
      results: [
        '40% faster transaction processing',
        '99.9% system uptime achieved',
        '30% increase in customer satisfaction',
        '25% reduction in operational costs'
      ],
      technologies: ['Azure Cloud', 'Fiber Networking', 'Modern POS Systems', 'Backup Solutions']
    },
    {
      id: 2,
      title: 'Cybersecurity Overhaul - Healthcare Practice',
      client: 'Hobart Medical Centre',
      category: 'Security Implementation',
      duration: '4 months',
      teamSize: '5 specialists',
      status: 'Completed',
      icon: Shield,
      color: 'cyber-green',
      challenge: 'HIPAA compliance issues, security vulnerabilities, and lack of proper data protection measures.',
      solution: 'Multi-layered security implementation including advanced firewalls, endpoint protection, staff training, and compliance audit.',
      results: [
        '100% HIPAA compliance achieved',
        'Zero security incidents post-implementation',
        'Enhanced patient data protection',
        'Streamlined compliance reporting'
      ],
      technologies: ['Next-Gen Firewalls', 'Endpoint Protection', 'Encryption', 'Compliance Tools']
    },
    {
      id: 3,
      title: 'Manufacturing Network Upgrade',
      client: 'Industrial Manufacturing Co.',
      category: 'Network Infrastructure',
      duration: '3 months',
      teamSize: '6 specialists',
      status: 'In Progress',
      icon: Network,
      color: 'cyber-purple',
      challenge: 'Legacy network infrastructure causing production delays and communication issues between facilities.',
      solution: 'Modern network architecture with redundant connections, industrial-grade hardware, and centralized management.',
      results: [
        '60% improvement in network speed',
        'Eliminated production downtime',
        'Enhanced inter-facility communication',
        'Scalable infrastructure for future growth'
      ],
      technologies: ['Industrial Ethernet', 'Redundant Systems', 'Network Monitoring', 'Cisco Hardware']
    }
  ]

  const projectCategories = [
    { name: 'Cloud Migration', count: '25+', icon: Cloud, color: 'cyber-blue' },
    { name: 'Cybersecurity', count: '40+', icon: Shield, color: 'cyber-green' },
    { name: 'Network Infrastructure', count: '35+', icon: Network, color: 'cyber-purple' },
    { name: 'Web Development', count: '50+', icon: Globe, color: 'neon-orange' },
    { name: 'Data Management', count: '20+', icon: Database, color: 'cyber-pink' },
    { name: 'IT Support', count: '100+', icon: Monitor, color: 'cyber-blue' }
  ]

  const testimonials = [
    {
      quote: "TassieConnect's transformation of our IT infrastructure exceeded all expectations. The project was delivered on time and within budget.",
      author: "Sarah Mitchell",
      role: "Operations Director",
      company: "Tasmania Retail Chain"
    },
    {
      quote: "The cybersecurity implementation gave us complete peace of mind. We now have bank-level security for our patient data.",
      author: "Dr. James Wilson",
      role: "Medical Director",
      company: "Hobart Medical Centre"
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
              <span className="holographic">SUCCESS</span>
              <br />
              <span className="text-white">STORIES</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
              Explore real-world transformations and discover how we've helped businesses 
              across Tasmania achieve their digital goals with innovative IT solutions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-16 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {projectCategories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className={`w-16 h-16 mx-auto mb-4 bg-${category.color}/10 border border-${category.color}/30 clip-corner flex items-center justify-center group-hover:bg-${category.color}/20 transition-all`}>
                  <category.icon className={`w-8 h-8 text-${category.color}`} />
                </div>
                <div className={`text-2xl font-tech font-bold text-${category.color} mb-1`}>
                  {category.count}
                </div>
                <div className="text-white/70 text-sm">{category.name}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              FEATURED <span className="text-cyber-blue text-glow">PROJECTS</span>
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Detailed case studies showcasing our expertise and results
            </p>
          </motion.div>

          <div className="space-y-16">
            {featuredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="cyber-card p-8 lg:p-12 relative overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Project Info */}
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className={`p-3 bg-${project.color}/10 border border-${project.color}/30 clip-corner`}>
                        <project.icon className={`w-8 h-8 text-${project.color}`} />
                      </div>
                      <div>
                        <span className={`text-${project.color} text-sm font-semibold`}>
                          {project.category}
                        </span>
                        <div className="flex items-center space-x-4 text-white/60 text-sm">
                          <span className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>{project.duration}</span>
                          </span>
                          <span className="flex items-center space-x-1">
                            <Users size={14} />
                            <span>{project.teamSize}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4">
                      {project.title}
                    </h3>
                    
                    <div className="space-y-6">
                      <div>
                        <h4 className="text-white font-semibold mb-2">Challenge</h4>
                        <p className="text-white/70 text-sm leading-relaxed">{project.challenge}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-white font-semibold mb-2">Solution</h4>
                        <p className="text-white/70 text-sm leading-relaxed">{project.solution}</p>
                      </div>

                      <div>
                        <h4 className="text-white font-semibold mb-3">Technologies Used</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, idx) => (
                            <span 
                              key={idx}
                              className={`px-3 py-1 bg-${project.color}/10 border border-${project.color}/30 text-${project.color} text-xs clip-angle`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Results */}
                  <div>
                    <h4 className="text-white font-semibold mb-6 text-xl">Key Results</h4>
                    <div className="space-y-4 mb-8">
                      {project.results.map((result, idx) => (
                        <div key={idx} className="flex items-start space-x-3">
                          <CheckCircle className={`w-5 h-5 text-${project.color} mt-0.5 flex-shrink-0`} />
                          <p className="text-white/80">{result}</p>
                        </div>
                      ))}
                    </div>

                    <div className="cyber-card p-6 bg-dark-surface/50">
                      <div className="flex items-center justify-between mb-4">
                        <h5 className="text-white font-semibold">Project Status</h5>
                        <span className={`px-3 py-1 bg-green-500/20 border border-green-500/40 text-green-400 text-sm clip-angle ${
                          project.status === 'In Progress' ? 'bg-yellow-500/20 border-yellow-500/40 text-yellow-400' : ''
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-white/60 text-sm mb-4">
                        Client: {project.client}
                      </p>
                      <button className="cyber-btn w-full justify-center group">
                        VIEW FULL CASE STUDY
                        <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <div className={`absolute top-4 right-4 w-12 h-12 border-t border-r border-${project.color}/20`}></div>
                <div className={`absolute bottom-4 left-4 w-8 h-8 border-b border-l border-${project.color}/20`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              CLIENT <span className="holographic">FEEDBACK</span>
            </h2>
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
                <p className="text-white/80 text-lg mb-6 italic leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-cyber-green/20 border border-cyber-green/40 clip-corner flex items-center justify-center">
                    <Users className="w-6 h-6 text-cyber-green" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.author}</div>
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
            className="cyber-card p-12"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              START YOUR <span className="holographic">PROJECT</span>
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              Ready to transform your business with cutting-edge IT solutions? 
              Let's discuss your project requirements and create a success story together.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold group"
              >
                DISCUSS YOUR PROJECT
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="cyber-btn px-8 py-4 text-lg font-semibold"
              >
                VIEW ALL SERVICES
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Projects