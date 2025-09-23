import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { 
  Users,
  Award,
  Mail,
  Linkedin,
  ArrowRight,
  Shield,
  Monitor,
  Network,
  Code
} from 'lucide-react'

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Michael Roberts',
      role: 'Founder & Lead Engineer',
      specialization: 'Network Infrastructure & Cybersecurity',
      experience: '15+ years',
      bio: 'Visionary leader with extensive experience in enterprise IT solutions. Specializes in designing secure, scalable network architectures for businesses across Tasmania.',
      certifications: ['CISSP', 'CCNA', 'AWS Solutions Architect'],
      skills: ['Network Security', 'Cloud Architecture', 'Team Leadership', 'Strategic Planning'],
      icon: Shield,
      color: 'cyber-blue'
    },
    {
      id: 2,
      name: 'Jessica Wong',
      role: 'Senior Developer & Cloud Architect',
      specialization: 'Web Development & Cloud Solutions',
      experience: '12+ years',
      bio: 'Full-stack development expert with deep expertise in modern web technologies and cloud infrastructure. Leads our digital transformation projects.',
      certifications: ['AWS Certified', 'Google Cloud Professional', 'React Specialist'],
      skills: ['Full Stack Development', 'Cloud Migration', 'DevOps', 'System Architecture'],
      icon: Code,
      color: 'cyber-green'
    },
    {
      id: 3,
      name: 'Andrew Davies',
      role: 'IT Support Specialist & Systems Administrator',
      specialization: 'Hardware & Software Support',
      experience: '10+ years',
      bio: 'Technical support expert providing comprehensive IT assistance. Known for rapid problem resolution and exceptional client service delivery.',
      certifications: ['CompTIA A+', 'Microsoft Certified', 'ITIL Foundation'],
      skills: ['Hardware Diagnostics', 'System Administration', 'Help Desk', 'Process Optimization'],
      icon: Monitor,
      color: 'cyber-purple'
    },
    {
      id: 4,
      name: 'Sarah Kim',
      role: 'Cybersecurity Analyst',
      specialization: 'Security Operations & Threat Analysis',
      experience: '8+ years',
      bio: 'Dedicated cybersecurity professional focused on protecting businesses from evolving threats. Leads our security monitoring and incident response teams.',
      certifications: ['CISSP', 'CEH', 'Security+'],
      skills: ['Threat Detection', 'Incident Response', 'Security Auditing', 'Compliance Management'],
      icon: Shield,
      color: 'neon-orange'
    },
    {
      id: 5,
      name: 'David Thompson',
      role: 'Network Engineer',
      specialization: 'Network Design & Implementation',
      experience: '9+ years',
      bio: 'Network infrastructure specialist with expertise in designing and implementing robust, scalable networking solutions for businesses of all sizes.',
      certifications: ['CCNP', 'Network+', 'Cisco Specialist'],
      skills: ['Network Design', 'Infrastructure Planning', 'Performance Optimization', 'Troubleshooting'],
      icon: Network,
      color: 'cyber-pink'
    },
    {
      id: 6,
      name: 'Emma Rodriguez',
      role: 'Project Manager & Client Success',
      specialization: 'Project Coordination & Client Relations',
      experience: '7+ years',
      bio: 'Results-driven project manager ensuring seamless delivery of IT solutions. Dedicated to exceeding client expectations and building long-term partnerships.',
      certifications: ['PMP', 'Agile Certified', 'ITIL'],
      skills: ['Project Management', 'Client Relations', 'Process Improvement', 'Quality Assurance'],
      icon: Users,
      color: 'cyber-blue'
    }
  ]

  const departmentStats = [
    { department: 'Engineering', count: '8', description: 'Expert Engineers' },
    { department: 'Support', count: '12', description: 'Support Specialists' },
    { department: 'Security', count: '6', description: 'Security Analysts' },
    { department: 'Management', count: '4', description: 'Project Managers' }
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
              <span className="holographic">EXPERT</span>
              <br />
              <span className="text-white">TEAM</span>
            </h1>
            <p className="text-xl text-white/70 max-w-3xl mx-auto mb-12">
              Meet the certified professionals behind Tasmania's most trusted IT solutions. 
              Our diverse team brings decades of combined experience and cutting-edge expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Department Stats */}
      <section className="py-16 bg-dark-surface/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {departmentStats.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl lg:text-5xl font-tech font-bold text-cyber-green mb-2 text-glow">
                  {dept.count}
                </div>
                <div className="text-white font-semibold mb-1">{dept.department}</div>
                <div className="text-white/60 text-sm">{dept.description}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              LEADERSHIP <span className="text-cyber-blue text-glow">TEAM</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="cyber-card p-8 group relative overflow-hidden"
              >
                {/* Member Header */}
                <div className="flex items-start space-x-6 mb-6">
                  <div className={`p-4 bg-${member.color}/10 border border-${member.color}/30 clip-corner group-hover:bg-${member.color}/20 transition-all`}>
                    <member.icon className={`w-12 h-12 text-${member.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{member.name}</h3>
                    <div className={`text-${member.color} font-semibold mb-1`}>{member.role}</div>
                    <div className="text-white/60 text-sm">{member.experience} Experience</div>
                  </div>
                </div>

                {/* Specialization */}
                <div className="mb-4">
                  <h4 className="text-white font-semibold mb-2">Specialization</h4>
                  <p className="text-white/70 text-sm">{member.specialization}</p>
                </div>

                {/* Bio */}
                <div className="mb-6">
                  <p className="text-white/70 text-sm leading-relaxed">{member.bio}</p>
                </div>

                {/* Skills */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Core Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, idx) => (
                      <span 
                        key={idx}
                        className={`px-3 py-1 bg-${member.color}/10 border border-${member.color}/30 text-${member.color} text-xs clip-angle`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Certifications */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Certifications</h4>
                  <div className="space-y-2">
                    {member.certifications.map((cert, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Award className={`w-4 h-4 text-${member.color}`} />
                        <span className="text-white/70 text-sm">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact */}
                <div className="flex items-center space-x-4">
                  <button className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 transition-all">
                    <Mail className="w-4 h-4 text-white" />
                  </button>
                  <button className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 transition-all">
                    <Linkedin className="w-4 h-4 text-white" />
                  </button>
                </div>

                {/* Decorative corner */}
                <div className={`absolute top-4 right-4 w-8 h-8 border-t border-r border-${member.color}/30 opacity-0 group-hover:opacity-100 transition-opacity`}></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-24 bg-dark-surface/30">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-8">
              OUR <span className="holographic">CULTURE</span>
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
              <div className="cyber-card p-6">
                <h3 className="text-xl font-bold text-cyber-green mb-4">Continuous Learning</h3>
                <p className="text-white/70 text-sm">
                  We invest in our team's growth through ongoing training, certifications, and conference attendance.
                </p>
              </div>
              <div className="cyber-card p-6">
                <h3 className="text-xl font-bold text-cyber-blue mb-4">Innovation First</h3>
                <p className="text-white/70 text-sm">
                  Encouraging creative problem-solving and adoption of cutting-edge technologies.
                </p>
              </div>
              <div className="cyber-card p-6">
                <h3 className="text-xl font-bold text-cyber-purple mb-4">Work-Life Balance</h3>
                <p className="text-white/70 text-sm">
                  Flexible work arrangements and support for personal development and wellbeing.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Careers CTA */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="cyber-card p-12"
          >
            <Users className="w-16 h-16 text-cyber-green mx-auto mb-6 animate-pulse-glow" />
            <h2 className="text-4xl lg:text-5xl font-tech font-bold mb-6">
              JOIN OUR <span className="holographic">TEAM</span>
            </h2>
            <p className="text-xl text-white/70 mb-8 max-w-2xl mx-auto">
              We're always looking for talented professionals to join our growing team. 
              Become part of Tasmania's leading IT innovation hub.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="cyber-btn-primary px-8 py-4 text-lg font-semibold group"
              >
                VIEW CAREERS
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="cyber-btn px-8 py-4 text-lg font-semibold"
              >
                SEND YOUR CV
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Team